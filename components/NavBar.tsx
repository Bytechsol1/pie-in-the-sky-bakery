import React, { useState } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const NavBar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 font-serif">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <a href="#" className="flex-shrink-0 flex items-center">
              <span className="text-3xl font-bold text-bakery-800 tracking-tight">Pie In the Sky</span>
            </a>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#menu" className="text-stone-600 hover:text-bakery-600 font-medium transition">Menu</a>
            <a href="#about" className="text-stone-600 hover:text-bakery-600 font-medium transition">About</a>
            <a href="#reviews" className="text-stone-600 hover:text-bakery-600 font-medium transition">Reviews</a>
            <a href="#contact" className="text-stone-600 hover:text-bakery-600 font-medium transition">Contact</a>
            <a href={`tel:${BUSINESS_INFO.phone}`} className="bg-bakery-600 text-white px-4 py-2 rounded-full hover:bg-bakery-700 transition flex items-center gap-2">
              <Phone size={16} />
              <span>Call Us</span>
            </a>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-stone-600 hover:text-bakery-600 focus:outline-none p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-bakery-50 border-t border-bakery-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#menu" className="block px-3 py-2 text-stone-700 hover:text-bakery-600 font-medium" onClick={() => setIsOpen(false)}>Menu</a>
            <a href="#about" className="block px-3 py-2 text-stone-700 hover:text-bakery-600 font-medium" onClick={() => setIsOpen(false)}>About</a>
            <a href="#reviews" className="block px-3 py-2 text-stone-700 hover:text-bakery-600 font-medium" onClick={() => setIsOpen(false)}>Reviews</a>
            <a href="#contact" className="block px-3 py-2 text-stone-700 hover:text-bakery-600 font-medium" onClick={() => setIsOpen(false)}>Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;