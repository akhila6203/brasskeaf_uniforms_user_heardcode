import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("uniforms_cart")) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("uniforms_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, size = product.sizes?.[0] || "M") => {
    setCart(prev => {
      const key = `${product.id}-${size}`;
      const found = prev.find(item => item.key === key);
      if (found) return prev.map(item => item.key === key ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, key, size, quantity: 1 }];
    });
  };

  const updateQuantity = (key, quantity) => {
    setCart(prev => prev.map(item => item.key === key ? { ...item, quantity: Math.max(1, quantity) } : item));
  };

  const removeFromCart = key => setCart(prev => prev.filter(item => item.key !== key));
  const clearCart = () => setCart([]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
  const shipping = subtotal > 0 && subtotal < 2000 ? 99 : 0;
  const total = subtotal + shipping;

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart, cartCount, subtotal, shipping, total }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);