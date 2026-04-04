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

// ── Rarity system berdasarkan harga ──────────────────────────
export const getRarity = (price) => {
  if (price >= 1000000) return { label: 'Legendary', color: '#FFD700', emoji: '👑', stars: 5 };
  if (price >= 700000)  return { label: 'Epic',      color: '#9B59B6', emoji: '💜', stars: 4 };
  if (price >= 400000)  return { label: 'Rare',      color: '#3498DB', emoji: '💙', stars: 3 };
  if (price >= 200000)  return { label: 'Uncommon',  color: '#2ECC71', emoji: '💚', stars: 2 };
  return                       { label: 'Common',    color: '#95A5A6', emoji: '🩶', stars: 1 };
};

// ── Buat garden entry baru untuk sebuah tanaman ───────────────
const createGardenEntry = (product) => ({
  ...product,
  gardenId:       `garden_${product.id}_${Date.now()}`,
  acquiredDate:   new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }),
  rarity:         getRarity(product.price),

  // Care Stats (0–100)
  water:      70,
  sunlight:   70,
  happiness:  70,
  fertilizer: 50,

  // Tracking kapan terakhir dirawat
  lastWatered:    null,
  lastSunbathed:  null,
  lastFertilized: null,

  // Level naik setiap dirawat
  level: 1,
  xp:    0,
});

export const AppProvider = ({ children }) => {
  const [isDarkMode,  setIsDarkMode]  = useState(false);
  const [cart,        setCart]        = useState([]);
  const [wishlist,    setWishlist]    = useState([]);
  const [history,     setHistory]     = useState([]);
  const [garden,      setGarden]      = useState([]); // My Garden collection

  const colors = isDarkMode ? darkColors : lightColors;

  const toggleDarkMode = useCallback(() => setIsDarkMode((p) => !p), []);

  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart((prev) => prev.filter((i) => i.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId, delta) => {
    setCart((prev) =>
      prev
        .map((i) => i.id === productId ? { ...i, quantity: i.quantity + delta } : i)
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const isInWishlist = useCallback(
    (productId) => wishlist.some((i) => i.id === productId),
    [wishlist]
  );

  const toggleWishlist = useCallback((product) => {
    setWishlist((prev) => {
      const exists = prev.some((i) => i.id === product.id);
      if (exists) return prev.filter((i) => i.id !== product.id);
      return [...prev, product];
    });
  }, []);

  const removeFromWishlist = useCallback((productId) => {
    setWishlist((prev) => prev.filter((i) => i.id !== productId));
  }, []);

  const wishlistToCart = useCallback(
    (product) => { addToCart(product); removeFromWishlist(product.id); },
    [addToCart, removeFromWishlist]
  );
  const checkout = useCallback(() => {
    if (cart.length === 0) return false;

    const transaction = {
      transactionId: generateTransactionId(),
      date: new Date().toLocaleDateString('id-ID', {
        day: '2-digit', month: 'long', year: 'numeric',
      }),
      items: cart.map((i) => ({ ...i })),
      total: cartTotal,
    };

    setHistory((prev) => [transaction, ...prev]);
    setGarden((prev) => {
      const newEntries = [];
      cart.forEach((item) => {
        // Cek apakah tanaman ini sudah ada di garden (unique per product id)
        const alreadyOwned = prev.some((g) => g.id === item.id);
        if (!alreadyOwned) {
          newEntries.push(createGardenEntry(item));
        }
      });
      return [...prev, ...newEntries];
    });

    setCart([]);
    return transaction.transactionId;
  }, [cart, cartTotal]);

  const waterPlant = useCallback((gardenId) => {
    setGarden((prev) =>
      prev.map((plant) => {
        if (plant.gardenId !== gardenId) return plant;
        const newXp     = plant.xp + 10;
        const newLevel  = Math.floor(newXp / 50) + 1;
        return {
          ...plant,
          water:       Math.min(100, plant.water + 25),
          happiness:   Math.min(100, plant.happiness + 5),
          lastWatered: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
          xp:          newXp,
          level:       newLevel,
        };
      })
    );
  }, []);

  const sunbathPlant = useCallback((gardenId) => {
    setGarden((prev) =>
      prev.map((plant) => {
        if (plant.gardenId !== gardenId) return plant;
        const newXp    = plant.xp + 8;
        const newLevel = Math.floor(newXp / 50) + 1;
        return {
          ...plant,
          sunlight:      Math.min(100, plant.sunlight + 20),
          happiness:     Math.min(100, plant.happiness + 5),
          lastSunbathed: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
          xp:            newXp,
          level:         newLevel,
        };
      })
    );
  }, []);

  const fertilizePlant = useCallback((gardenId) => {
    setGarden((prev) =>
      prev.map((plant) => {
        if (plant.gardenId !== gardenId) return plant;
        const newXp    = plant.xp + 15;
        const newLevel = Math.floor(newXp / 50) + 1;
        return {
          ...plant,
          fertilizer:     Math.min(100, plant.fertilizer + 30),
          happiness:      Math.min(100, plant.happiness + 10),
          lastFertilized: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
          xp:             newXp,
          level:          newLevel,
        };
      })
    );
  }, []);

  const gardenCount    = garden.length;
  const gardenMaxLevel = garden.length > 0 ? Math.max(...garden.map((p) => p.level)) : 0;

  const value = {
    isDarkMode, toggleDarkMode, colors,
    cart, cartCount, cartTotal, addToCart, removeFromCart, updateQuantity,
    wishlist, isInWishlist, toggleWishlist, removeFromWishlist, wishlistToCart,
    history, checkout,
    garden, gardenCount, gardenMaxLevel,
    waterPlant, sunbathPlant, fertilizePlant,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};