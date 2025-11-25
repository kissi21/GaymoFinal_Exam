import { calculateSubtotal, isLowStock } from '../utils/calculations';

export default function ProductCard({
  product,
  onQuantityChange,
  onAddToCart,
  onViewDetails,
}) {
  const subtotal = calculateSubtotal(product.price, product.quantity);
  const lowStock = isLowStock(product.quantity);

  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />
      <div className="product-info">
        <div className="product-name">{product.name}</div>
        <span className="product-category">{product.category}</span>

        <div className="product-price">${product.price.toFixed(2)}</div>

        <div className="product-quantity">
          <span>Quantity:</span>
          <div className="quantity-controls">
            <button
              onClick={() => onQuantityChange(product.id, product.quantity - 1)}
              disabled={product.quantity <= 1}
            >
              −
            </button>
            <div className="quantity-display">{product.quantity}</div>
            <button
              onClick={() => onQuantityChange(product.id, product.quantity + 1)}
            >
              +
            </button>
          </div>
        </div>

        <div className="stock-status">
          {lowStock ? (
            <span className="stock-low">⚠ Low Stock!</span>
          ) : (
            <span className="stock-good">✓ In Stock</span>
          )}
        </div>

        <div className="product-subtotal">
          Subtotal: ${subtotal.toFixed(2)}
        </div>

        <div className="product-actions">
          <button
            className="view-details-btn"
            onClick={() => onViewDetails(product.id)}
          >
            View Details
          </button>
          <button
            className="add-to-cart-btn"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
