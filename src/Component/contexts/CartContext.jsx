import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product, quantity) => {
    setCart((prevCart) => {
      const pid = product._id ?? product.id;
      const existingItem = prevCart.find((item) => item.id === pid);

      if (existingItem) {
        return prevCart.map((item) =>
          item.id === pid
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      } else {
        // normalize stored item to have `id` field for consistent comparisons
        const newItem = { ...product, id: pid, quantity };
        return [...prevCart, newItem];
      }
    });

    toast.success(`${product.name} added to cart`);
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}
