import React from 'react';

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Home'];

/**
 * CategoryFilter — pill-style toggle buttons for product categories.
 * Props: selectedCategory (string), setSelectedCategory (fn)
 */
const CategoryFilter = ({ selectedCategory, setSelectedCategory }) => (
    <div className="filter-row">
        {CATEGORIES.map((cat) => (
            <button
                key={cat}
                className={`filter-btn${cat === selectedCategory ? ' active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={cat === selectedCategory}
            >
                {cat}
            </button>
        ))}
    </div>
);

export default CategoryFilter;
