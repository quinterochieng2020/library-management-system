import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { books } from './books.data';
import { Book } from './book.model';

@Injectable()
export class BooksService {
  findAll(filters: { search?: string; genreId?: string }): Book[] {
    const search = filters.search?.trim().toLocaleLowerCase();
    const genreId = this.parseGenreId(filters.genreId);

    return books.filter((book) => {
      const matchesSearch = !search
        || book.title.toLocaleLowerCase().includes(search)
        || book.author.toLocaleLowerCase().includes(search);
      const matchesGenre = genreId === undefined || book.genre.id === genreId;

      return matchesSearch && matchesGenre;
    });
  }

  findOne(id: number): Book {
    const book = books.find((item) => item.id === id);
    if (!book) {
      throw new NotFoundException(`Book with ID ${id} was not found.`);
    }

    return book;
  }

  private parseGenreId(value?: string): number | undefined {
    if (value === undefined || value.trim() === '') {
      return undefined;
    }

    const normalized = value.trim();
    if (!/^[1-9]\d*$/.test(normalized)) {
      throw new BadRequestException('genreId must be a positive integer.');
    }

    const genreId = Number(normalized);
    if (!Number.isSafeInteger(genreId)) {
      throw new BadRequestException('genreId must be a positive integer.');
    }

    return genreId;
  }
}
