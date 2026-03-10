import React from 'react';
import ProductCard from './ProductCard';

/**
 * ProductList — renders the grid of products, or an empty-state message.
 */
const ProductList = ({ products }) => {
    if (products.length === 0) {
        return (
            <div className="product-grid">
                <div className="empty">
                    <div className="empty-icon-box">
                        <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <h3 className="empty-title">No products found</h3>
                    <p className="empty-sub">Try a different keyword or clear your filters.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="product-grid">
            {products.map((product, i) => (
                <ProductCard key={product.id} product={product} animDelay={i * 0.07} />
            ))}
        </div>
    );
};

export default ProductList;
