import React from 'react';
import { ShoppingCart, Search } from 'react-feather';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 bg-[#c8bd7f]">
      <span className="font-serif text-xl tracking-wide">CRAFT</span>
      <div className="flex items-center gap-5">
        <button aria-label="Cart">
          <ShoppingCart size={20} />
        </button>
        <button aria-label="Search">
          <Search size={20} />
        </button>
      </div>
    </nav>
  );
}