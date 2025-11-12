import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { CartContext } from "../context/CartContext"; // ✅ import your context

export default function Cart() {
  const navigate = useNavigate();
  const { cart, setCart } = useContext(CartContext); // ✅ get from context

  const updateQty = (i, val) => {
    const updated = [...cart];
    updated[i].qty = Number(val);
    setCart(updated); // ✅ updates context (and localStorage automatically)
  };

  const remove = (i) => {
    const updated = [...cart];
    updated.splice(i, 1);
    setCart(updated); // ✅ no need for window reload
  };

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  if (cart.length === 0)
    return (
      <div className="empty-cart-container">
        <FaShoppingCart className="empty-cart-icon" />
        <h2>Your Cart is Empty</h2>
        <p>Looks like you haven’t added anything yet!</p>
        <Link to="/" className="shop-now-btn">
          🛍️ Go Shopping
        </Link>
      </div>
    );

  return (
    <div>
      <h1 className="page-title">Cart</h1>
      <div className="cart-grid">
        <div className="cart-items">
          {cart.map((it, idx) => (
            <div key={idx} className="cart-row">
              <div>{it.title}</div>
              <div>${it.price.toFixed(2)}</div>
              <div>
                <input
                  type="number"
                  value={it.qty}
                  min="1"
                  onChange={(e) => updateQty(idx, e.target.value)}
                />
              </div>
              <div>
                <button className="btn-link" onClick={() => remove(idx)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="cart-summary">
          <div>Subtotal: ${total.toFixed(2)}</div>
          <button className="btn" onClick={() => navigate("/checkout")}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
