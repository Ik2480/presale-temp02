'use client';

import { useState } from 'react';
import { FaRocket } from 'react-icons/fa';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 text-teal-700">
            <FaRocket className="w-full h-full" />
          </div>
          <span className="text-xl font-bold text-teal-700">NOVA</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          <a href="#hero" className="hover:text-teal-500">Home</a>
          <a href="#tokenomics" className="hover:text-teal-500">Tokenomics</a>
          <a href="#howtobuy" className="hover:text-teal-500">How to Buy</a>
          <a href="#community" className="hover:text-teal-500">Community</a>
          <a href="#roadmap" className="hover:text-teal-500">Roadmap</a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col space-y-2 bg-white p-4 shadow">
          <a href="#hero" className="hover:text-teal-500">Home</a>
          <a href="#tokenomics" className="hover:text-teal-500">Tokenomics</a>
          <a href="#howtobuy" className="hover:text-teal-500">How to Buy</a>
          <a href="#community" className="hover:text-teal-500">Community</a>
          <a href="#roadmap" className="hover:text-teal-500">Roadmap</a>
        </div>
      )}
    </nav>
  );
}
