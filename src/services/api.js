const API_BASE_URL = 'http://localhost:9000';

// Product APIs
export const fetchProducts = async (params = {}) => {
  try {
    const queryParams = new URLSearchParams();
    if (params.sortBy) queryParams.append('sortBy', params.sortBy);
    if (params.order) queryParams.append('order', params.order);
    if (params.category) queryParams.append('category', params.category);
    if (params.minPrice) queryParams.append('minPrice', params.minPrice);
    if (params.maxPrice) queryParams.append('maxPrice', params.maxPrice);

    const url = `${API_BASE_URL}/products${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
    return { success: false, data: [] };
  }
};

export const searchProducts = async (query) => {
  try {
    const response = await fetch(`${API_BASE_URL}/products/search?q=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error searching products:', error);
    return { success: false, data: [] };
  }
};

export const filterProducts = async (params = {}) => {
  try {
    const queryParams = new URLSearchParams();
    if (params.category) queryParams.append('category', params.category);
    if (params.minPrice) queryParams.append('minPrice', params.minPrice);
    if (params.maxPrice) queryParams.append('maxPrice', params.maxPrice);
    if (params.minRating) queryParams.append('minRating', params.minRating);

    const url = `${API_BASE_URL}/products/filter?${queryParams.toString()}`;
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error filtering products:', error);
    return { success: false, data: [] };
  }
};

// Category APIs
export const fetchCategories = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/categories`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    return { success: false, data: [] };
  }
};

// Cart APIs
export const fetchCartItems = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/cart`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching cart:', error);
    return { success: false, data: [] };
  }
};

export const addToCart = async (productId, quantity = 1) => {
  try {
    const response = await fetch(`${API_BASE_URL}/cart`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ productId, quantity }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error adding to cart:', error);
    return { success: false, error: { message: 'Failed to add to cart' } };
  }
};

export const updateCartItem = async (cartItemId, quantity) => {
  try {
    const response = await fetch(`${API_BASE_URL}/cart/${cartItemId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ quantity }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error updating cart item:', error);
    return { success: false, error: { message: 'Failed to update cart' } };
  }
};

export const removeFromCart = async (cartItemId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/cart/${cartItemId}`, {
      method: 'DELETE',
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error removing from cart:', error);
    return { success: false, error: { message: 'Failed to remove from cart' } };
  }
};

export const clearCart = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/cart`, {
      method: 'DELETE',
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error clearing cart:', error);
    return { success: false };
  }
};

