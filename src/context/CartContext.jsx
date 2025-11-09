import { createContext, useState } from "react";
import Swal from "sweetalert2";

// creating context
export const CartContext = createContext();

// creating provider with children (function)
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]); // Array to hold cart items

  const addToCart = (product) => {
    if (cartItems.includes(product)) {
      //   alert(`Already in cart `);
      Swal.fire({
        icon: "error",
        title: "The item was already added to your cart!",
      });
    } else {
      setCartItems((prev) => [...prev, product]);
      Swal.fire({
        position: "center",
        icon: "success",
        title: "Item added to your cart!",
        showConfirmButton: false,
        timer: 2500,
      });
    }
  };

  const cartCount = cartItems.length; // Count of unique products in the cart

  return (
    <CartContext.Provider value={{ addToCart, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};
