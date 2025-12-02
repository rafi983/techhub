import React from 'react';
import Home from './pages/Home';
import Cart from './pages/Cart';
import { CartProvider } from './context/CartContext';
import { NavigationProvider, useNavigation } from './context/NavigationContext';

function AppContent() {
  const { currentPage } = useNavigation();

  return (
    <>
      {currentPage === 'home' ? <Home /> : <Cart />}
    </>
  );
}

function App() {
  return (
    <NavigationProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </NavigationProvider>
  );
}

export default App;
