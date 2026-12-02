import { useEffect, useState } from 'react';
import BookCard from './BookCard.jsx';

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export default function BookGrid({ genreId, search }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadBooks() {
      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams();
        if (genreId.trim()) params.set('genreId', genreId.trim());
        if (search.trim()) params.set('search', search.trim());

        const query = params.toString();
        const response = await fetch(
          `${API_URL}/books${query ? `?${query}` : ''}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`Could not load books (HTTP ${response.status}).`);
        }

        const data = await response.json();
        // Supports either a plain array or a paginated { items: [...] } response.
        const list = Array.isArray(data) ? data : (data.items ?? data.data ?? []);
        if (!Array.isArray(list)) {
          throw new Error('The books API returned an unexpected response.');
        }
        setBooks(list);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong while loading books.');
          setBooks([]);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadBooks();
    return () => controller.abort();
  }, [genreId, search]);

  if (loading) return <p role="status">Loading books...</p>;
  if (error) return <p role="alert" className="error">{error}</p>;
  if (books.length === 0) return <p>No books found. Try another search or genre.</p>;

  return (
    <section className="book-grid" aria-label="Books">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </section>
  );
}
