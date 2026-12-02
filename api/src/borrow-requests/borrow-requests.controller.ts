import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';

@Controller('borrow-requests')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BorrowRequestsController {
  constructor(private readonly service: BorrowRequestsService) {}

  // Any logged-in member
  @Post()
  create(@Req() req: any, @Body() dto: CreateBorrowRequestDto) {
    return this.service.create(req.user.id, dto);
  }

  @Get('mine')
  findMine(@Req() req: any) {
    return this.service.findMine(req.user.id);
  }

  // Admin: list all, optionally filtered ?status=PENDING
  @Get()
  @Roles('LIBRARIAN', 'ADMIN')
  findAll(@Query('status') status?: BorrowStatus) {
    return this.service.findAll(status);
  }

  // Librarian-only status update (fine auto-computed on RETURNED)
  @Patch(':id')
  @Roles('LIBRARIAN', 'ADMIN')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBorrowRequestDto,
  ) {
    return this.service.updateStatus(id, dto);
  }
}
