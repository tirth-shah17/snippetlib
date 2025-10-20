'use client';
import { useState } from 'react';
import { FiSearch } from 'react-icons/fi';

export default function SearchBar() {
  const [query, setQuery] = useState('');

  return (
    <div className="relative max-w-2xl">
      <input
        type="text"
        placeholder="Search snippets..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full px-0 py-4 bg-transparent border-b border-[#1a1a1a] text-white placeholder-gray-600 focus:outline-none focus:border-white transition-colors text-lg font-light"
      />
      <FiSearch className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
    </div>
  );
}
