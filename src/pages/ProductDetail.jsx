import React from 'react';
import { calculateSubtotal, isLowStock } from '../utils/calculations';

export default function ProductDetail({
  product,
  onQuantityChange,
  onAddToCart,
  onBack,
}) {
  if (!product) {
    return <div className="empty-message">Product not found</div>;
  }

  const subtotal = calculateSubtotal(product.price, product.quantity);
  const lowStock = isLowStock(product.quantity);

  return (
    <div>
      <button className="back-button" onClick={onBack}>
        ← Back to Products
      </button>

      <div className="product-detail">
        <div className="detail-header">
          <img
            src={product.image}
            alt={product.name}
            className="detail-image"
          />

          <div className="detail-info">
            <h1>{product.name}</h1>
            <span className="detail-category">{product.category}</span>

            <div className="detail-price">${product.price.toFixed(2)}</div>

            <div className="detail-rating">
              Rating: <span>⭐ {product.rating}/5</span>
            </div>

            <div className="detail-section">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            <div className="detail-section">
              <h3>Specifications</h3>
              <div className="detail-specs">
                <ul>
                  {product.specification
                    .split('\n')
                    .filter((spec) => spec.trim())
                    .map((spec, idx) => (
                      <li key={idx}>{spec.trim()}</li>
                    ))}
                </ul>
              </div>
            </div>

            <div className="detail-section">
              <h3>Availability</h3>
              <p>
                {lowStock ? (
                  <span className="stock-low">⚠ Low Stock: {product.quantity} available</span>
                ) : (
                  <span className="stock-good">✓ In Stock: {product.quantity} available</span>
                )}
              </p>
            </div>

            <div className="detail-section">
              <h3>Subtotal: ${subtotal.toFixed(2)}</h3>
              <div className="product-quantity">
                <span>Quantity:</span>
                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      onQuantityChange(product.id, product.quantity - 1)
                    }
                    disabled={product.quantity <= 1}
                  >
                    −
                  </button>
                  <div className="quantity-display">{product.quantity}</div>
                  <button
                    onClick={() =>
                      onQuantityChange(product.id, product.quantity + 1)
                    }
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="detail-actions">
              <button
                className="add-to-cart-btn"
                onClick={() => onAddToCart(product)}
                style={{ flex: 1 }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
