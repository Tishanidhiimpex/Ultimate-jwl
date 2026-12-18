import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export const MAX_COMPARE = 4;

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [compare, setCompare] = useState([]); // product ids, in the order they were added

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

  // Returns false when the compare list is already full
  const toggleCompare = useCallback(
    (id) => {
      if (compare.includes(id)) {
        setCompare((prev) => prev.filter((x) => x !== id));
        return true;
      }
      if (compare.length >= MAX_COMPARE) return false;
      setCompare((prev) => [...prev, id]);
      return true;
    },
    [compare]
  );

  const clearCompare = useCallback(() => setCompare([]), []);

  const value = useMemo(
    () => ({
      items,
      wishlist,
      cartCount: items.reduce((sum, i) => sum + i.qty, 0),
      addToCart,
      toggleWishlist,
      isWishlisted: (id) => wishlist.includes(id),
      compare,
      toggleCompare,
      clearCompare,
      isCompared: (id) => compare.includes(id),
    }),
    [items, wishlist, compare, addToCart, toggleWishlist, toggleCompare, clearCompare]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
