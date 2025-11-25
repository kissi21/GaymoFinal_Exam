import React from 'react';
import { calculateTotal } from '../utils/calculations';

export default function Cart({ cartItems }) {
  const total = calculateTotal(cartItems);
  const itemCount = cartItems.length;

  return (
    <div className="cart-summary">
      <h3>Cart Summary</h3>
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
  );
}
