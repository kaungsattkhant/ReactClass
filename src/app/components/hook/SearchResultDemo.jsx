'use client';
import { Suspense, useState } from 'react';
import SearchResults from './SearchResults';

export default function SearchResultDemo() {
  const [query, setQuery] = useState('');
  console.log('SearchResultDemo render query value:', query);
  return (
    <>
      <label>
        Search albums:
        <input value={query} onChange={e => setQuery(e.target.value)} />
      </label>
      <Suspense fallback={<h2>Loading...</h2>}>
        <SearchResults query={query} />
      </Suspense>
    </>
  );
}
