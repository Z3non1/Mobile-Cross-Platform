import React, { createContext, useContext, useState, useCallback } from 'react';
import { lightColors, darkColors } from '../theme/colors';

const AppContext = createContext(null);

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};

const generateTransactionId = () => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  let id = '';
  for (let i = 0; i < 3; i++) id += letters[Math.floor(Math.random() * letters.length)];
  for (let i = 0; i < 3; i++) id += numbers[Math.floor(Math.random() * numbers.length)];
  return id;
};

export const AppProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [history, setHistory] = useState([]);

  const colors = isDarkMode ? darkColors : lightColors;

  const toggleDarkMode = useCallback(() => setIsDarkMode((prev) => !prev), []);

  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const isInWishlist = useCallback(
    (productId) => wishlist.some((item) => item.id === productId),
    [wishlist]
  );

  const toggleWishlist = useCallback((product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) return prev.filter((item) => item.id !== product.id);
      return [...prev, product];
    });
  }, []);

  const removeFromWishlist = useCallback((productId) => {
    setWishlist((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const wishlistToCart = useCallback(
    (product) => {
      addToCart(product);
      removeFromWishlist(product.id);
    },
    [addToCart, removeFromWishlist]
  );

  const checkout = useCallback(() => {
    if (cart.length === 0) return false;
    const transaction = {
      transactionId: generateTransactionId(),
      date: new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
      items: cart.map((item) => ({ ...item })),
      total: cartTotal,
    };
    setHistory((prev) => [transaction, ...prev]);
    setCart([]);
    return transaction.transactionId;
  }, [cart, cartTotal]);

  const value = {
    isDarkMode, toggleDarkMode, colors,
    cart, cartCount, cartTotal, addToCart, removeFromCart, updateQuantity,
    wishlist, isInWishlist, toggleWishlist, removeFromWishlist, wishlistToCart,
    history, checkout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};