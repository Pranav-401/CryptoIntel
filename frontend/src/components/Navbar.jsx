// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed w-full bg-[#121826] bg-opacity-90 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
        <Link to="/" className="text-2xl font-bold text-[#00FFE0]">
          CryptoIntel
        </Link>
        <div className="space-x-6">
          <Link
            to="/login"
            className="text-white font-semibold hover:text-[#00FFE0] transition"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="bg-[#00FFE0] text-[#0B0F1A] px-4 py-2 rounded-lg font-semibold hover:bg-[#00CCAA] transition"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
