import { IsInt, IsPositive } from 'class-validator';

export class CreateBorrowRequestDto {
  /** The reading-list entry the member wants to borrow. */
  @IsInt()
  @IsPositive()
  readingListItemId: number;
}
