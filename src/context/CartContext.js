import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // `options.size` keeps different ring sizes as separate cart lines
  const addToCart = useCallback((product, qty = 1, options = {}) => {
    const key = options.size ? `${product.id}-${options.size}` : String(product.id);
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { ...product, ...options, key, qty }];
    });
  }, []);

  const toggleWishlist = useCallback((id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const value = useMemo(
    () => ({
      items,
      wishlist,
      cartCount: items.reduce((sum, i) => sum + i.qty, 0),
      addToCart,
      toggleWishlist,
      isWishlisted: (id) => wishlist.includes(id),
    }),
    [items, wishlist, addToCart, toggleWishlist]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
