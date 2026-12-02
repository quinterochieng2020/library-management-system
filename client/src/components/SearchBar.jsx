import { useEffect, useState } from 'react';

export default function SearchBar({ onSearch, delay = 400 }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onSearch(value.trim());
    }, delay);

    return () => clearTimeout(timeoutId);
  }, [value, delay, onSearch]);

  return (
    <label className="search-bar">
      <span>Search books</span>
      <input
        type="search"
        placeholder="Search by title or author..."
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </label>
  );
}
