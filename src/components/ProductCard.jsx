import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

function ProductCard({ product }) {
  const { isInCart, getCartItemByProductId, addToCart, removeFromCart } = useCart();
  const [loading, setLoading] = useState(false);

  const inCart = isInCart(product.id);
  const cartItem = getCartItemByProductId(product.id);

  const handleCartAction = async () => {
    setLoading(true);
    if (inCart && cartItem) {
      await removeFromCart(cartItem.id);
    } else {
      await addToCart(product.id, 1);
    }
    setLoading(false);
  };

  // Calculate image URL
  const imageUrl = product.image
    ? `http://localhost:9000/${product.image}`
    : 'https://via.placeholder.com/400';

  return (
    <div className="soft-card overflow-hidden hover:-translate-y-1 transition-all">
      <div className="aspect-square bg-gradient-to-br from-slate-100 via-white to-rose-50 flex items-center justify-center">
        <img
          src={imageUrl}
          alt={product.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400?text=No+Image';
          }}
        />
      </div>
      <div className="p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg text-slate-900 line-clamp-2">
            {product.title}
          </h3>
          {product.stock < 10 && product.stock > 0 && (
            <span className="px-2 py-1 text-xs rounded-full bg-orange-50 text-orange-600 font-semibold">
              Low Stock
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-amber-500">⭐ {product.rating_rate || 0}</span>
          <span className="text-slate-500">({product.rating_count || 0} reviews)</span>
        </div>
        <p className="text-slate-500 text-sm">
          Category: <span className="font-semibold">{product.category}</span>
        </p>
        <p className="text-slate-600 text-sm line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-slate-900">${product.price.toLocaleString()}</span>
          <span className={`text-sm font-medium ${product.stock > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
            {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
          </span>
        </div>
        <button
          onClick={handleCartAction}
          disabled={loading || product.stock === 0}
          className={`w-full py-2.5 rounded-lg font-semibold transition-colors ${
            inCart 
              ? 'bg-red-500 hover:bg-red-600 text-white' 
              : 'button-primary'
          } ${(loading || product.stock === 0) ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {loading ? 'Loading...' : inCart ? 'Remove From Cart' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

