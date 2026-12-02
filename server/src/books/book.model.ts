export interface Genre {
  id: number;
  name: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  genre: Genre;
  description: string;
  publishedYear: number;
  isbn: string;
  coverImage?: string;
}
