import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { updateCartItem } from '../services/api';

function CartItem({ item }) {
  const { removeFromCart, loadCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);

  const product = item.product || {};
  const imageUrl = product.image
    ? `http://localhost:9000/${product.image}`
    : 'https://via.placeholder.com/100';

  const handleRemove = async () => {
    setLoading(true);
    await removeFromCart(item.id);
    setLoading(false);
  };

  const handleQuantityChange = async (newQuantity) => {
    if (newQuantity < 1) return;

    // Check stock limit
    if (newQuantity > product.stock) {
      alert(`Sorry, only ${product.stock} items available in stock`);
      return;
    }

    setUpdating(true);
    const response = await updateCartItem(item.id, newQuantity);
    if (response.success) {
      await loadCart();
    } else {
      alert(response.error?.message || 'Failed to update quantity');
    }
    setUpdating(false);
  };

  return (
    <div className="soft-card p-4 flex gap-4">
      <img
        src={imageUrl}
        alt={product.title}
        className="w-24 h-24 object-cover rounded-lg bg-slate-100"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/100?text=No+Image';
        }}
      />
      <div className="flex-1 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-lg text-slate-900">{product.title}</h3>
            <p className="text-slate-500 text-sm">
              Category: {product.category} • Stock: {product.stock}
            </p>
          </div>
          <button
            onClick={handleRemove}
            disabled={loading}
            className="text-slate-400 hover:text-rose-500 disabled:opacity-50"
            aria-label="Remove"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleQuantityChange(item.quantity - 1)}
              disabled={updating || item.quantity <= 1}
              className="h-8 w-8 rounded-full border border-slate-200 flex items-center justify-center hover:border-rose-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              −
            </button>
            <span className="text-sm font-semibold min-w-[2rem] text-center">
              {updating ? '...' : item.quantity}
            </span>
            <button
              onClick={() => handleQuantityChange(item.quantity + 1)}
              disabled={updating || item.quantity >= product.stock}
              className="h-8 w-8 rounded-full border border-slate-200 flex items-center justify-center hover:border-rose-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              +
            </button>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-slate-900">
              ${(product.price * item.quantity).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="text-xs text-slate-500">
              ${product.price.toLocaleString()} each
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartItem;

