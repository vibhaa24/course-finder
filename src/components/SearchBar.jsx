import React from "react";

export default function SearchBar({ query, setQuery }) {
  return (
    <div className="controls" aria-hidden={false}>
      <input
        aria-label="Search courses"
        className="search-input"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search courses, e.g., React, Backend..."
      />
    </div>
  );
}
