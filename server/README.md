# Library API

NestJS API for the React library client.

## Run

```sh
npm install
npm run start:dev
```

The API listens on `http://localhost:3000` by default, matching the client's `VITE_API_URL`.

## Endpoints

- `GET /books` — returns a JSON array; supports optional `search` (title or author) and `genreId` query parameters.
- `GET /books/:id` — returns a book, or `404` when it does not exist.

The starter catalog is held in memory in `src/books/books.data.ts`. Set `PORT` to change the listening port, or set `CORS_ORIGIN` to a comma-separated list of allowed origins.
