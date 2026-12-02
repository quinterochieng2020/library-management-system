import { useState } from 'react';
import BookGrid from '../components/BookGrid.jsx';
import SearchBar from '../components/SearchBar.jsx';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');

  return (
    <main className="page">
      <header className="page-header">
        <h1>Book Library</h1>
        <p>Discover your next favourite book.</p>
      </header>

      <section className="filters" aria-label="Book filters">
        <SearchBar onSearch={setSearch} />
        <label className="genre-filter">
          <span>Genre ID</span>
          <input
            type="text"
            inputMode="numeric"
            placeholder="All genres"
            value={genreId}
            onChange={(event) => setGenreId(event.target.value)}
          />
        </label>
      </section>

      <BookGrid search={search} genreId={genreId} />
    </main>
  );
}
