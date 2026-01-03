// src/components/Navbar.js
import React, { useState } from "react";
import { ShoppingCart, Menu, X, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ isLoggedIn, cartCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="bg-blue-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">SportDepo</Link>

        <div className="flex items-center gap-4">
          <button onClick={() => navigate("/cart")} className="relative">
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {isLoggedIn ? (
            <User />
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="bg-white text-blue-600 px-3 py-1 rounded"
            >
              Login
            </button>
          )}

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
