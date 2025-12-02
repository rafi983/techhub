import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { fetchProducts, fetchCategories, filterProducts, searchProducts } from '../services/api';

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('newest');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState([]);
  const [selectedRating, setSelectedRating] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchTimeout, setSearchTimeout] = useState(null);

  // Fetch categories on mount
  useEffect(() => {
    loadCategories();
  }, []);

  // Fetch products when filters or sort changes
  useEffect(() => {
    loadProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortBy, sortOrder, selectedCategories, selectedPriceRanges, selectedRating]);

  const loadCategories = async () => {
    const response = await fetchCategories();
    if (response.success) {
      setCategories(response.data || []);
    }
  };

  const loadProducts = async () => {
    setLoading(true);

    // If filters are applied, use filter endpoint
    if (selectedCategories.length > 0 || selectedPriceRanges.length > 0 || selectedRating) {
      const filterParams = {};

      if (selectedCategories.length > 0) {
        filterParams.category = selectedCategories[0]; // API accepts single category
      }

      if (selectedPriceRanges.length > 0) {
        const prices = selectedPriceRanges.flatMap(range => {
          if (range === '0-2000') return [0, 2000];
          if (range === '2000-5000') return [2000, 5000];
          if (range === '5000+') return [5000, 999999];
          return [];
        });
        if (prices.length > 0) {
          filterParams.minPrice = Math.min(...prices);
          filterParams.maxPrice = Math.max(...prices);
        }
      }

      if (selectedRating) {
        filterParams.minRating = selectedRating;
      }

      const response = await filterProducts(filterParams);
      if (response.success) {
        let sortedProducts = response.data || [];
        sortedProducts = clientSideSort(sortedProducts);
        setProducts(sortedProducts);
      }
    } else {
      // No filters, fetch all products (sorting done client-side)
      const response = await fetchProducts();
      if (response.success) {
        let sortedProducts = response.data || [];
        sortedProducts = clientSideSort(sortedProducts);
        setProducts(sortedProducts);
      }
    }

    setLoading(false);
  };

  // Client-side sorting for newest/oldest
  const clientSideSort = (productList) => {
    const sorted = [...productList];
    if (sortBy === 'newest') {
      sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === 'oldest') {
      sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    }
    return sorted;
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);

    // Clear previous timeout
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }

    // Set new timeout for debouncing
    const timeout = setTimeout(async () => {
      if (query.trim() === '') {
        loadProducts();
      } else {
        setLoading(true);
        const response = await searchProducts(query);
        if (response.success) {
          let sortedProducts = response.data || [];
          sortedProducts = clientSideSort(sortedProducts);
          setProducts(sortedProducts);
        }
        setLoading(false);
      }
    }, 500);

    setSearchTimeout(timeout);
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    if (value === 'Newest') {
      setSortBy('newest');
      setSortOrder('desc');
    } else if (value === 'Oldest') {
      setSortBy('oldest');
      setSortOrder('asc');
    } else if (value === 'Price: Low to High') {
      setSortBy('price-asc');
      setSortOrder('asc');
    } else if (value === 'Price: High to Low') {
      setSortBy('price-desc');
      setSortOrder('desc');
    }
  };

  // Get display value for select dropdown based on current sortBy state
  const getSortDisplayValue = () => {
    if (sortBy === 'newest') return 'Newest';
    if (sortBy === 'oldest') return 'Oldest';
    if (sortBy === 'price-asc') return 'Price: Low to High';
    if (sortBy === 'price-desc') return 'Price: High to Low';
    return 'Newest'; // default
  };

  const handleCategoryChange = (categoryName) => {
    setSelectedCategories(prev => {
      if (prev.includes(categoryName)) {
        return prev.filter(c => c !== categoryName);
      } else {
        return [categoryName]; // Only one category at a time for API
      }
    });
  };

  const handlePriceRangeChange = (range) => {
    setSelectedPriceRanges(prev => {
      if (prev.includes(range)) {
        return prev.filter(r => r !== range);
      } else {
        return [...prev, range];
      }
    });
  };

  const handleRatingChange = (rating) => {
    setSelectedRating(prev => prev === rating ? null : rating);
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setSelectedPriceRanges([]);
    setSelectedRating(null);
    setSearchQuery('');
  };

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-12 space-y-10">
        {/* Hero */}
        <section className="soft-card px-6 sm:px-8 py-10 flex flex-col lg:flex-row gap-8">
          <div className="flex-1 space-y-4">
            <span className="pill">
              <span className="h-2 w-2 rounded-full bg-rose-500"></span>
              Curated tech for 2025
            </span>
            <h1 className="text-3xl sm:text-4xl font-semibold leading-tight text-slate-900">
              Build a setup that feels handcrafted for you.
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl">
              Premium desktops, laptops, and workstations tuned for creators, engineers, and gamers. Thoughtful thermals, quiet builds, and concierge support.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="button-primary px-4 py-3">Shop flagship rigs</button>
              <button className="button-ghost px-4 py-3">Talk to a build specialist</button>
            </div>
            <div className="flex items-center gap-6 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-semibold">
                  4.9
                </span>
                <span>Average customer rating</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-semibold">
                  24h
                </span>
                <span>Rapid build & dispatch</span>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-80">
            <div className="soft-card p-6 h-full">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Trending collections</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-700">Creator Pro rigs</span>
                  <span className="text-rose-500 font-semibold">+38%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-700">RTX 4090 builds</span>
                  <span className="text-rose-500 font-semibold">Popular</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-700">Ultra-light laptops</span>
                  <span className="text-rose-500 font-semibold">Editor pick</span>
                </div>
              </div>
              <div className="mt-5 p-3 rounded-xl bg-rose-50 text-rose-700">
                Concierge support included on every purchase.
              </div>
            </div>
          </div>
        </section>

        {/* Search Bar */}
        <div className="soft-card p-4">
          <div className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="16.65" y1="16.65" x2="21" y2="21"></line>
            </svg>
            <input
              type="text"
              placeholder="Search for products..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="flex-1 bg-transparent text-base placeholder:text-slate-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Filters & Products Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar Filters */}
          <div className="md:col-span-1 space-y-4">
            <div className="soft-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-900">Filters</h3>
                <button
                  onClick={handleClearFilters}
                  className="text-xs text-rose-500 font-semibold hover:text-rose-600"
                >
                  Clear
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="font-medium text-sm mb-3 text-slate-700">Category</h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label key={category.id} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category.name)}
                        onChange={() => handleCategoryChange(category.name)}
                        className="w-4 h-4 text-rose-500 rounded border-slate-300"
                      />
                      <span className="ml-3 text-sm text-slate-700">{category.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-6">
                <h4 className="font-medium text-sm mb-3 text-slate-700">Price Range</h4>
                <div className="space-y-2">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedPriceRanges.includes('0-2000')}
                      onChange={() => handlePriceRangeChange('0-2000')}
                      className="w-4 h-4 text-rose-500"
                    />
                    <span className="ml-3 text-sm text-slate-700">$0 - $2000</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedPriceRanges.includes('2000-5000')}
                      onChange={() => handlePriceRangeChange('2000-5000')}
                      className="w-4 h-4 text-rose-500"
                    />
                    <span className="ml-3 text-sm text-slate-700">$2000 - $5000</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedPriceRanges.includes('5000+')}
                      onChange={() => handlePriceRangeChange('5000+')}
                      className="w-4 h-4 text-rose-500"
                    />
                    <span className="ml-3 text-sm text-slate-700">$5000+</span>
                  </label>
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <h4 className="font-medium text-sm mb-3 text-slate-700">Rating</h4>
                <div className="space-y-2">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedRating === 4.5}
                      onChange={() => handleRatingChange(4.5)}
                      className="w-4 h-4 text-rose-500 rounded border-slate-300"
                    />
                    <span className="ml-3 text-sm text-slate-700">4.5 ⭐ & up</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedRating === 4.0}
                      onChange={() => handleRatingChange(4.0)}
                      className="w-4 h-4 text-rose-500 rounded border-slate-300"
                    />
                    <span className="ml-3 text-sm text-slate-700">4.0 ⭐ & up</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedRating === 3.5}
                      onChange={() => handleRatingChange(3.5)}
                      className="w-4 h-4 text-rose-500 rounded border-slate-300"
                    />
                    <span className="ml-3 text-sm text-slate-700">3.5 ⭐ & up</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="md:col-span-3">
            {/* Sorting Options */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-slate-600">
                {loading ? 'Loading...' : `Showing ${products.length} products`}
              </p>
              <div className="flex items-center gap-2">
                <label htmlFor="sort" className="text-sm font-medium text-slate-700">
                  Sort by:
                </label>
                <select
                  id="sort"
                  value={getSortDisplayValue()}
                  onChange={handleSortChange}
                  className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 bg-white"
                >
                  <option>Newest</option>
                  <option>Oldest</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="soft-card overflow-hidden">
                    <div className="aspect-square bg-slate-100 animate-pulse"></div>
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-slate-200 rounded animate-pulse"></div>
                      <div className="h-4 bg-slate-200 rounded animate-pulse w-3/4"></div>
                      <div className="h-4 bg-slate-200 rounded animate-pulse w-2/3"></div>
                      <div className="h-4 bg-slate-200 rounded animate-pulse w-1/2"></div>
                      <button
                        className="w-full bg-slate-200 text-white py-2 rounded-lg font-medium mt-2 animate-pulse"
                        disabled
                      ></button>
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="soft-card p-12 text-center">
                <p className="text-slate-500 text-lg">No products found</p>
                <button
                  onClick={handleClearFilters}
                  className="mt-4 button-primary px-6 py-2"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Home;

