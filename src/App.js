// App.js
import React from "react";
import CartProvider from "./CartProvider";
import Navbar from "./Navbar";
import ProductList from "./ProductList";
import Cart from "./Cart";

const App = () => {
  return (
    <CartProvider>
      <Navbar />
      <ProductList />
      <Cart />
    </CartProvider>
  );
};

export default App;
