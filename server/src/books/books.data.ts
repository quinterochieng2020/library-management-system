import { Book } from './book.model';

export const books: Book[] = [
  {
    id: 1,
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    genre: { id: 1, name: 'Classic' },
    description: 'Elizabeth Bennet navigates questions of family, first impressions, and love in Regency England.',
    publishedYear: 1813,
    isbn: '9780141439518',
  },
  {
    id: 2,
    title: 'The Time Machine',
    author: 'H. G. Wells',
    genre: { id: 2, name: 'Science Fiction' },
    description: 'An inventor travels into the distant future and encounters a radically changed human world.',
    publishedYear: 1895,
    isbn: '9780141439976',
  },
  {
    id: 3,
    title: 'The Adventures of Sherlock Holmes',
    author: 'Arthur Conan Doyle',
    genre: { id: 3, name: 'Mystery' },
    description: 'Sherlock Holmes and Dr. Watson investigate a collection of puzzling cases in Victorian London.',
    publishedYear: 1892,
    isbn: '9780451506868',
  },
  {
    id: 4,
    title: 'Frankenstein',
    author: 'Mary Shelley',
    genre: { id: 2, name: 'Science Fiction' },
    description: 'Victor Frankenstein creates a living being and faces the consequences of abandoning his creation.',
    publishedYear: 1818,
    isbn: '9780486282114',
  },
  {
    id: 5,
    title: 'The Secret Garden',
    author: 'Frances Hodgson Burnett',
    genre: { id: 4, name: 'Children' },
    description: 'A lonely child discovers a hidden garden that helps transform life at a country estate.',
    publishedYear: 1911,
    isbn: '9780141321062',
  },
];
