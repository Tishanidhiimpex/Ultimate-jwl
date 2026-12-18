import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export const MAX_COMPARE = 4;

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [compare, setCompare] = useState([]); // product ids, in the order they were added
  // Signed-in customer ({ firstName, lastName, email }) and the orders placed this session.
  // TODO: replace with real authentication + order API; never keep passwords here.
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);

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

  const updateQty = useCallback((key, qty) => {
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.max(1, qty) } : i)));
  }, []);

  const removeFromCart = useCallback((key) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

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
  const clearWishlist = useCallback(() => setWishlist([]), []);

  const signIn = useCallback((profile) => setUser(profile), []);
  const signOut = useCallback(() => setUser(null), []);
  const updateUser = useCallback((changes) => setUser((prev) => ({ ...prev, ...changes })), []);
  const addOrder = useCallback((order) => setOrders((prev) => [order, ...prev]), []);

  const value = useMemo(
    () => ({
      items,
      wishlist,
      cartCount: items.reduce((sum, i) => sum + i.qty, 0),
      cartTotal: items.reduce((sum, i) => sum + i.price * i.qty, 0),
      addToCart,
      updateQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted: (id) => wishlist.includes(id),
      clearWishlist,
      compare,
      toggleCompare,
      clearCompare,
      isCompared: (id) => compare.includes(id),
      user,
      signIn,
      signOut,
      updateUser,
      orders,
      addOrder,
    }),
    [items, wishlist, compare, addToCart, updateQty, removeFromCart, clearCart, toggleWishlist, clearWishlist, toggleCompare, clearCompare, user, signIn, signOut, updateUser, orders, addOrder]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
