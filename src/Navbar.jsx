// Navbar.jsx
import React, { useContext } from "react";
import { CartContext } from "./CartContext";

const Navbar = () => {
  const { cartCount } = useContext(CartContext);

  return (
    <div>
      <h3>My Shop</h3>
      <p>Cart Items: {cartCount}</p>
    </div>
  );
};

export default Navbar;
