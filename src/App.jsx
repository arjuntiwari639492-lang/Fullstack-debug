import React, { useState, useMemo } from 'react';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import ProductList from './components/ProductList';
import { products } from './data/products';

/**
 * App — root component. Manages global filter state and renders
 * the sticky nav, hero section, search/filter controls, and product list.
 */
function App() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filtered = useMemo(() => products.filter(p => {
        const nameMatch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
        const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
        return nameMatch && catMatch;
    }), [searchTerm, selectedCategory]);

    const isFiltered = searchTerm.trim() !== '' || selectedCategory !== 'All';

    return (
        <>
            {/* Ambient background */}
            <div className="bg-radials" aria-hidden="true" />

            {/* ── Sticky Navbar ── */}
            <nav className="navbar" role="navigation" aria-label="Main navigation">
                <div className="navbar-inner">
                    <span className="nav-logo">product.<span>discovery</span></span>
                    <span className="nav-badge">
                        <span className="nav-dot" />
                        Live 2026
                    </span>
                </div>
            </nav>

            {/* ── Page content ── */}
            <div className="page">

                {/* Hero */}
                <header className="hero">
                    <div className="hero-eyebrow">
                        <span className="hero-eyebrow-dot" />
                        New Collection 2026
                    </div>
                    <h1 className="hero-title">
                        Discover<br />
                        <span className="hero-title-gradient">Premium Products</span>
                    </h1>
                    <p className="hero-sub">
                        A curated collection of exceptional items crafted for those who value quality, design, and performance.
                    </p>
                </header>

                {/* Search + Filters */}
                <section aria-label="Filters" className="controls">
                    <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                    <CategoryFilter
                        selectedCategory={selectedCategory}
                        setSelectedCategory={setSelectedCategory}
                    />
                </section>

                {/* Results label */}
                <div className="results-bar">
                    <h2 className="results-title">
                        {isFiltered ? 'Results' : 'All Products'}
                    </h2>
                    <span className="results-pill">{filtered.length} items</span>
                </div>

                {/* Grid */}
                <main>
                    <ProductList products={filtered} />
                </main>

                {/* Footer */}
                <footer className="footer">
                    <span className="footer-logo">product.<span>discovery</span></span>
                    <span className="footer-copy">© {new Date().getFullYear()} Precision Design Lab</span>
                </footer>
            </div>
        </>
    );
}

export default App;
