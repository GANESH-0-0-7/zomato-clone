import { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem('zomato_cart') || '[]'));

  const sync = (nextItems) => {
    setItems(nextItems);
    localStorage.setItem('zomato_cart', JSON.stringify(nextItems));
  };

  const addItem = (item) => {
    const existing = items.find((cartItem) => cartItem.foodId === item.foodId);
    const nextItems = existing
      ? items.map((cartItem) =>
          cartItem.foodId === item.foodId ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
        )
      : [...items, { ...item, quantity: 1 }];

    sync(nextItems);
  };

  const updateQuantity = (foodId, quantity) => {
    const nextItems = items
      .map((item) => (item.foodId === foodId ? { ...item, quantity } : item))
      .filter((item) => item.quantity > 0);
    sync(nextItems);
  };

  const clearCart = () => sync([]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const value = useMemo(() => ({ items, addItem, updateQuantity, clearCart, subtotal }), [items, subtotal]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
