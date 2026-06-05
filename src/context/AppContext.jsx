import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => localStorage.getItem('stratum-theme') || 'orange');
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('stratum-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('stratum-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('stratum-cart', JSON.stringify(cart));
  }, [cart]);

  const toggleTheme = (newTheme) => setTheme(newTheme);
  
  const addToCart = (product) => {
    setCart(prev => {
      // Check if item already exists to avoid duplicates if desired, 
      // but usually clothing allows multiple of same item.
      // For simplicity, we'll just add it.
      return [...prev, { ...product, cartId: Date.now() }];
    });
    setIsCartOpen(true); // Open cart automatically when adding
  };

  const removeFromCart = (cartId) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  };

  const clearCart = () => setCart([]);
  
  return (
    <AppContext.Provider value={{ 
      theme, 
      toggleTheme, 
      cart, 
      addToCart, 
      removeFromCart, 
      clearCart,
      isCartOpen,
      setIsCartOpen
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
