// src/pages/Landing.jsx
import React from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0B0F1A] to-[#1B1F2E] text-white font-sans">
      <Navbar />
      {/* Hero Section */}
      <section className="flex flex-col justify-center items-center text-center py-32 px-4 md:px-16">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-wide">
          CryptoIntel
        </h1>
        <p className="text-lg md:text-2xl mb-12 max-w-3xl">
          Autonomous Cryptocurrency Intelligence System for monitoring,
          analyzing, and securing suspicious wallet activities across the web.
        </p>
        <Link
          to="/dashboard"
          className="bg-[#00FFE0] text-[#0B0F1A] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#00CCAA] transition-transform transform hover:scale-105"
        >
          Explore More
        </Link>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 md:px-16 bg-[#121826]">
        <h2 className="text-4xl font-bold mb-16 text-center tracking-wide">
          Why CryptoIntel?
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-[#1B1F33] p-8 rounded-2xl shadow-lg hover:scale-105 transform transition">
            <h3 className="text-xl font-semibold mb-3">Real-time Monitoring</h3>
            <p>
              Continuously track cryptocurrency wallets across web, social, and
              dark web platforms for suspicious activity.
            </p>
          </div>
          <div className="bg-[#1B1F33] p-8 rounded-2xl shadow-lg hover:scale-105 transform transition">
            <h3 className="text-xl font-semibold mb-3">
              Advanced Categorization
            </h3>
            <p>
              Organize wallets into risk categories like Money Laundering,
              Fraud, Terror Financing, or Others for smarter analysis.
            </p>
          </div>
          <div className="bg-[#1B1F33] p-8 rounded-2xl shadow-lg hover:scale-105 transform transition">
            <h3 className="text-xl font-semibold mb-3">Secure Data Handling</h3>
            <p>
              All wallet details and sources are securely stored and can be
              exported in CSV/JSON for investigations.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center bg-[#121826] mt-12">
        <p>
          © 2025 CryptoIntel. All Rights Reserved. | Focused on Crypto Security
        </p>
      </footer>
    </div>
  );
};

export default Landing;
