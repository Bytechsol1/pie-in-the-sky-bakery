import React from 'react';
import { MENU_ITEMS } from '../constants';

const MenuSection: React.FC = () => {
  return (
    <section id="menu" className="py-24 bg-bakery-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-bakery-600 font-bold uppercase tracking-widest text-sm mb-3">Made Fresh Daily</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-800">Our Menu Favorites</h3>
          <div className="w-24 h-1.5 bg-bakery-500 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {MENU_ITEMS.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group flex flex-col h-full border border-stone-100">
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-4 py-1.5 rounded-full text-xs font-bold text-bakery-800 uppercase tracking-wider shadow-sm">
                  {item.category}
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-3 gap-4">
                  <h4 className="text-2xl font-serif font-bold text-stone-800 group-hover:text-bakery-700 transition-colors leading-tight">
                    {item.name}
                  </h4>
                  <span className="text-xl font-bold text-bakery-600 whitespace-nowrap">{item.price}</span>
                </div>
                <p className="text-stone-600 leading-relaxed mb-6 flex-grow">
                  {item.description}
                </p>
                <div className="pt-6 border-t border-stone-100">
                   <button className="w-full py-2 rounded-lg border-2 border-stone-200 text-stone-600 font-bold hover:border-bakery-500 hover:text-bakery-600 hover:bg-bakery-50 transition-colors uppercase text-sm tracking-wide">
                     Add to Order
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
             <a href="#" className="inline-block bg-stone-800 text-white px-12 py-4 rounded-full hover:bg-stone-700 transition font-bold tracking-wide uppercase text-sm shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                View Full Menu
             </a>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;