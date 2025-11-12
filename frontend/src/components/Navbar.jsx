import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import { FaShoppingCart } from "react-icons/fa";

export default function Navbar() {
  const { cartCount } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="navbar">
      <div className="brand">
        <Link to="/">ModernStore</Link>
      </div>
      <nav>
        <Link to="/cart" className="cart-link">
          <FaShoppingCart className="cart-icon" />
          <span>Cart ({cartCount})</span>
        </Link>

        {user ? (
          <>
            <span className="nav-user">Hi, {user.name}</span>
            <Link to="/admin" className="admin-link">
              Admin
            </Link>
            <button className="btn-link logout-link" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </div>
  );
}
