import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { Book } from './book.model';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(
    @Query('search') search?: string,
    @Query('genreId') genreId?: string,
  ): Book[] {
    return this.booksService.findAll({ search, genreId });
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Book {
    return this.booksService.findOne(id);
  }
}
