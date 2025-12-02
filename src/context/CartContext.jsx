import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchCartItems, addToCart as addToCartAPI, removeFromCart as removeFromCartAPI } from '../services/api';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(false);

  // Fetch cart items on mount
  const loadCart = async () => {
    setLoading(true);
    const response = await fetchCartItems();
    if (response.success) {
      setCartItems(response.data || []);
      setCartCount(response.data?.length || 0);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadCart();
  }, []);

  // Add to cart
  const addToCart = async (productId, quantity = 1) => {
    const response = await addToCartAPI(productId, quantity);
    if (response.success) {
      await loadCart(); // Reload cart
      return { success: true };
    }
    return response;
  };

  // Remove from cart
  const removeFromCart = async (cartItemId) => {
    const response = await removeFromCartAPI(cartItemId);
    if (response.success) {
      await loadCart(); // Reload cart
      return { success: true };
    }
    return response;
  };

  // Check if product is in cart
  const isInCart = (productId) => {
    return cartItems.some(item => item.productId === productId);
  };

  // Get cart item by product ID
  const getCartItemByProductId = (productId) => {
    return cartItems.find(item => item.productId === productId);
  };

  const value = {
    cartItems,
    cartCount,
    loading,
    addToCart,
    removeFromCart,
    loadCart,
    isInCart,
    getCartItemByProductId,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

