import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';
import { useNavigation } from '../context/NavigationContext';

function Cart() {
  const { cartItems, loadCart } = useCart();
  const { navigateTo } = useNavigation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await loadCart();
      setLoading(false);
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Calculate totals
  const subtotal = cartItems.reduce((total, item) => {
    return total + (item.product?.price || 0) * item.quantity;
  }, 0);

  const shipping = 0; // Free shipping
  const tax = 0;
  const total = subtotal + shipping + tax;

  const handleContinueShopping = (e) => {
    e.preventDefault();
    navigateTo('home');
  };

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-10 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 font-semibold uppercase tracking-wide">
              Your bag
            </p>
            <h1 className="text-3xl font-semibold text-slate-900">Shopping Cart</h1>
          </div>
          <a
            href="/"
            onClick={handleContinueShopping}
            className="text-sm font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-2 cursor-pointer"
          >
            <span>Continue shopping</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </a>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-slate-500">Loading cart...</p>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="soft-card p-12 text-center">
            <p className="text-slate-500 text-lg mb-4">Your cart is empty</p>
            <a
              href="/"
              onClick={handleContinueShopping}
              className="button-primary px-6 py-2 inline-block cursor-pointer"
            >
              Start Shopping
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
            </div>

            {/* Checkout Form */}
            <div className="lg:col-span-1">
              <div className="soft-card p-6 sticky top-24 space-y-6">
                <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

                {/* Summary */}
                <div className="space-y-3 border-slate-200">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Shipping</span>
                    <span className="text-emerald-600 font-semibold">Free</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Tax</span>
                    <span>${tax}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold pt-3 text-slate-900 border-t border-slate-200 mt-3">
                    <span>Total</span>
                    <span>${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <button className="w-full button-primary py-3 rounded-lg font-semibold text-base">
                  Proceed to Checkout
                </button>

                {/* Additional Info */}
                <div className="text-xs text-slate-500 text-center">
                  <p>Secure checkout powered by TechHub</p>
                  <p className="mt-1">Free returns within 30 days</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

export default Cart;
