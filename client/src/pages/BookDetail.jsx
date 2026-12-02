import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadBook() {
      setLoading(true);
      setError('');
      setBook(null);

      try {
        const response = await fetch(`${API_URL}/books/${encodeURIComponent(id)}`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          if (response.status === 404) throw new Error('Book not found.');
          throw new Error(`Could not load this book (HTTP ${response.status}).`);
        }
        const data = await response.json();
        setBook(data.book ?? data);
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Unable to load book details.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadBook();
    return () => controller.abort();
  }, [id]);

  return (
    <main className="page">
      <p><Link to="/">← Back to all books</Link></p>
      {loading && <p role="status">Loading book details...</p>}
      {error && <p role="alert" className="error">{error}</p>}
      {book && (
        <article className="book-detail">
          {book.coverImage && (
            <img className="detail-cover" src={book.coverImage} alt={`Cover of ${book.title}`} />
          )}
          <div>
            <h1>{book.title || 'Untitled book'}</h1>
            <p><strong>Author:</strong> {book.author || 'Unknown author'}</p>
            {book.genre?.name && <p><strong>Genre:</strong> {book.genre.name}</p>}
            {book.description && <p>{book.description}</p>}
            {book.publishedYear && <p><strong>Published:</strong> {book.publishedYear}</p>}
            {book.isbn && <p><strong>ISBN:</strong> {book.isbn}</p>}
          </div>
        </article>
      )}
    </main>
  );
}
