import React from 'react';
import { BUSINESS_INFO } from '../constants';
import { Award, ShoppingBag, BookOpen } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-stone-900 text-white overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://loremflickr.com/1920/1080/bakery,pastry" 
          alt="Bakery background" 
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-48 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 bg-bakery-500/90 text-white px-4 py-1.5 rounded-full mb-8 backdrop-blur-sm animate-fade-in-up shadow-lg">
           <Award size={18} />
           <span className="font-bold tracking-wide text-sm uppercase">{BUSINESS_INFO.yearsInBusiness} Years of Excellence</span>
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 text-bakery-100 drop-shadow-2xl tracking-tight">
          Pie In the Sky
        </h1>
        <p className="text-xl md:text-2xl text-stone-100 max-w-3xl mb-12 font-light leading-relaxed drop-shadow-md">
          {BUSINESS_INFO.description} Experience the warm aroma of fresh baking in the heart of Juneau.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
          <a href="#" className="bg-bakery-600 hover:bg-bakery-500 text-white px-10 py-4 rounded-full font-bold text-lg transition transform hover:-translate-y-1 shadow-xl flex items-center justify-center gap-2">
            <ShoppingBag size={20} />
            Order Online
          </a>
          <a href="#menu" className="bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 backdrop-blur-md px-10 py-4 rounded-full font-bold text-lg transition flex items-center justify-center gap-2">
            <BookOpen size={20} />
            View Menu
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;