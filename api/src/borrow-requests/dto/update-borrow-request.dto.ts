import { BorrowStatus } from '@prisma/client';
import { IsDateString, IsEnum, IsOptional } from 'class-validator';

export class UpdateBorrowRequestDto {
  @IsEnum(BorrowStatus)
  status: BorrowStatus;

  /** Optional override for when the book came back (defaults to now). */
  @IsOptional()
  @IsDateString()
  returnedAt?: string;
}
