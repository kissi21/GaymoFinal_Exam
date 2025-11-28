import React from 'react';
import Badge from './Badge';
import { calculateTotal } from '../utils/calculations';

export default function Cart({ cartItems, onBackToProducts }) {
  const total = calculateTotal(cartItems);
  const itemCount = cartItems.length;

  return (
    <div className="cart-container">
      <button className="back-btn-top" onClick={onBackToProducts}>← Back to Products</button>
      <div className="cart-header" style={{ position: 'relative' }}>
        <h3>Cart Summary <Badge count={itemCount} /></h3>
      </div>
      <div className="cart-summary">
      <div className="summary-row">
        <span className="summary-label">Items in Cart:</span>
        <span>{itemCount}</span>
      </div>
      {itemCount > 0 && (
        <>
          <div className="summary-row">
            <span className="summary-label">Total Products:</span>
            <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
          </div>
          <div className="summary-row total">
            <span className="summary-label">Total Value:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </>
      )}
      {itemCount === 0 && (
        <div className="empty-message">Your cart is empty</div>
      )}
      </div>
    </div>
  );
}
