// ProductList.jsx
import React, { useContext } from "react";
import { CartContext } from "./CartContext";

const products = [
  { id: 1, name: "Apple", price: 50 },
  { id: 2, name: "Banana", price: 20 },
  { id: 3, name: "Orange", price: 30 },
];

const ProductList = () => {
  const { dispatch } = useContext(CartContext);

  return (
    <div>
      <h3>Products</h3>
      {products.map(product => (
        <div key={product.id}>
          <span>
            {product.name} - ₹{product.price}
          </span>
          <button
            onClick={() =>
              dispatch({ type: "ADD_ITEM", payload: product })
            }
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
