import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="nav-logo">
        <Link
          to="/"
          style={{
            textDecoration: "none",
            color: "white",
            fontWeight: "bold",
            fontSize: "20px"
          }}
        >
          Restaurant
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/admin">Admin</Link>
      </div>

      {/* CART */}
      <div className="nav-cart" onClick={() => alert("Go to Cart / Orders")}>
        🛒 <span className="cart-count">{cartCount}</span>
      </div>
    </nav>
  );
}

export default Navbar;
