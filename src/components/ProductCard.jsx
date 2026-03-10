import React from 'react';

/**
 * ProductCard — displays a single product with image, category badge,
 * name, description, price, and an add-to-cart action button.
 */
const ProductCard = ({ product, animDelay = 0 }) => (
    <div className="p-card" style={{ animationDelay: `${animDelay}s` }}>
        {/* ── Image ── */}
        <div className="p-card-img">
            <img src={product.image} alt={product.name} loading="lazy" />
            <span className="p-cat-chip">{product.category}</span>
        </div>

        {/* ── Body ── */}
        <div className="p-card-body">
            <h3 className="p-name">{product.name}</h3>
            <p className="p-desc">{product.description}</p>

            <div className="p-card-footer">
                <div>
                    <p className="p-price-label">Price</p>
                    <p className="p-price">₹{product.price.toLocaleString('en-IN')}</p>
                </div>
                <button className="p-add-btn" aria-label={`Add ${product.name} to cart`}>
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                    </svg>
                </button>
            </div>
        </div>
    </div>
);

export default ProductCard;
