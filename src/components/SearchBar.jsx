import React from 'react';

/**
 * SearchBar — controlled text input with an inline search icon and clear button.
 * Props: searchTerm (string), setSearchTerm (fn)
 */
const SearchBar = ({ searchTerm, setSearchTerm }) => (
    <div className="search-shell">
        <span className="search-icon">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
        </span>

        <input
            className="search-input"
            type="text"
            placeholder="Search products…"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search products"
        />

        {searchTerm && (
            <button
                className="search-clear"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
            >
                <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        )}
    </div>
);

export default SearchBar;
