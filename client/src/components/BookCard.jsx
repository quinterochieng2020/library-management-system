import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <article className="book-card">
      {book.coverImage && (
        <img className="book-cover" src={book.coverImage} alt={`Cover of ${book.title}`} />
      )}
      <div className="book-card-content">
        <h2>{book.title || 'Untitled book'}</h2>
        <p>{book.author || 'Unknown author'}</p>
        {book.genre?.name && <p className="book-genre">{book.genre.name}</p>}
        <Link to={`/books/${book.id}`}>View details</Link>
      </div>
    </article>
  );
}
