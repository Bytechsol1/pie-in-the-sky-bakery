import React from 'react';
import { BUSINESS_INFO } from '../constants';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h4 className="text-2xl font-serif font-bold text-white mb-2">{BUSINESS_INFO.name}</h4>
            <p className="text-sm">Making Juneau sweeter since {new Date().getFullYear() - BUSINESS_INFO.yearsInBusiness}.</p>
          </div>
          
          <div className="flex gap-6 text-sm font-medium">
             <a href="#" className="hover:text-white transition">Home</a>
             <a href="#menu" className="hover:text-white transition">Menu</a>
             <a href="#reviews" className="hover:text-white transition">Reviews</a>
             <a href="#contact" className="hover:text-white transition">Contact</a>
          </div>

          <div className="text-xs flex items-center gap-1">
             <span>Crafted with</span>
             <Heart size={12} className="text-red-500 fill-current" />
             <span>in Juneau, AK</span>
          </div>
        </div>
        <div className="mt-8 text-center text-xs text-stone-600">
          © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;