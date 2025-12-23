// CartProvider.jsx
import React, { useReducer } from "react";
import { CartContext } from "./CartContext";
import { cartReducer, initialState } from "./cartReducer";

const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const cartCount = state.items.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = state.items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{ state, dispatch, cartCount, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
