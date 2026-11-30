
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  ShoppingCart,
  Utensils,
  Menu,
  X,
  Search,
  User,
} from "lucide-react";

import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      {/* Logo */}

      <Link to="/" className="logo">
        <Utensils size={28} />
        <span>
          Speedy<span className="logo-orange">Eats</span>
        </span>
      </Link>

      {/* Desktop Navigation */}

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/orders">My Orders</Link>
        <Link to="/login">Login / Register</Link>
      </div>

      {/* Navigation Actions */}

      <div className="nav-actions">

        <button
          className="search-btn"
          onClick={() => navigate("/menu")}
          aria-label="Search food"
        >
          <Search size={20} />
        </button>

        <Link to="/cart" className="cart-btn">
          <ShoppingCart size={20} />
          <span>Cart ({cartCount})</span>
        </Link>

        {token ? (
          <button
            className="login-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        ) : (
          <Link to="/login" className="login-btn">
            Sign In
          </Link>
        )}

      </div>

      {/* Mobile Menu Button */}

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>

      {/* Mobile Navigation */}

      {menuOpen && (
        <div className="mobile-nav">

          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link to="/menu" onClick={() => setMenuOpen(false)}>
            Menu
          </Link>

          <Link to="/orders" onClick={() => setMenuOpen(false)}>
            My Orders
          </Link>

          <Link to="/cart" onClick={() => setMenuOpen(false)}>
            <ShoppingCart size={18} />
            Cart ({cartCount})
          </Link>

          {token ? (
            <button onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)}>
              <User size={18} />
              Sign In
            </Link>
          )}

        </div>
      )}

    </nav>
  );
}

export default Navbar;


