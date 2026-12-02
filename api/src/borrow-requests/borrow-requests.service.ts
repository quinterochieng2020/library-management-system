import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { calculateFine } from './fine-calculator';

const LOAN_PERIOD_DAYS = 14;
const FINE_RATE_PER_DAY = 0.5;

const ALLOWED_TRANSITIONS: Record<BorrowStatus, BorrowStatus[]> = {
  PENDING: ['APPROVED', 'REJECTED'],
  APPROVED: ['BORROWED', 'REJECTED'],
  BORROWED: ['RETURNED'],
  REJECTED: [],
  RETURNED: [],
};

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const item = await this.prisma.readingListItem.findFirst({
      where: { id: dto.readingListItemId, userId },
    });
    if (!item) {
      throw new NotFoundException('Reading list item not found');
    }

    const existing = await this.prisma.borrowRequest.findFirst({
      where: {
        userId,
        bookId: item.bookId,
        status: { in: ['PENDING', 'APPROVED', 'BORROWED'] },
      },
    });
    if (existing) {
      throw new BadRequestException('You already have an open request for this book');
    }

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: item.bookId,
        readingListItemId: item.id,
      },
      include: { book: true },
    });
  }

  findAll(status?: BorrowStatus) {
    return this.prisma.borrowRequest.findMany({
      where: status ? { status } : undefined,
      include: { book: true, user: { select: { id: true, email: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  findMine(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      include: { book: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: number, dto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!request) throw new NotFoundException('Borrow request not found');

    if (!ALLOWED_TRANSITIONS[request.status].includes(dto.status)) {
      throw new BadRequestException(
        `Cannot change status from ${request.status} to ${dto.status}`,
      );
    }

    const data: Record<string, unknown> = { status: dto.status };

    if (dto.status === 'BORROWED') {
      const due = new Date();
      due.setDate(due.getDate() + LOAN_PERIOD_DAYS);
      data.dueDate = due;
    }

    if (dto.status === 'RETURNED') {
      const returnedAt = dto.returnedAt ? new Date(dto.returnedAt) : new Date();
      data.returnedAt = returnedAt;
      data.fineAmount = request.dueDate
        ? calculateFine(request.dueDate, returnedAt, FINE_RATE_PER_DAY)
        : 0;
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data,
      include: { book: true },
    });
  }
}
