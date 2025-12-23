// Cart.jsx
import React, { useContext } from "react";
import { CartContext } from "./CartContext";

const Cart = () => {
  const { state, dispatch, totalPrice } = useContext(CartContext);

  if (state.items.length === 0) {
    return <p>Cart is empty</p>;
  }

  return (
    <div>
      <h3>Your Cart</h3>

      {state.items.map(item => (
        <div key={item.id}>
          <span>
            {item.name} - ₹{item.price} × {item.qty}
          </span>

          <button
            onClick={() =>
              dispatch({ type: "INCREASE_QTY", payload: item })
            }
          >
            +
          </button>

          <button
            onClick={() =>
              dispatch({ type: "DECREASE_QTY", payload: item })
            }
          >
            -
          </button>

          <button
            onClick={() =>
              dispatch({ type: "REMOVE_ITEM", payload: item })
            }
          >
            Remove
          </button>
        </div>
      ))}

      <h4>Total Price: ₹{totalPrice}</h4>
    </div>
  );
};

export default Cart;
