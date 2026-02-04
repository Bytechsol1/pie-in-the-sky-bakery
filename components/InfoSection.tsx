import React from 'react';
import { HOURS, BUSINESS_INFO } from '../constants';
import { MapPin, Phone, Mail, Clock, CreditCard } from 'lucide-react';

const InfoSection: React.FC = () => {
  return (
    <section id="contact" className="bg-stone-800 text-stone-300 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact & Hours */}
          <div>
            <h3 className="text-3xl font-serif font-bold text-white mb-8">Visit Us</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
              {/* Address */}
              <div className="flex gap-4">
                <div className="bg-bakery-600 p-3 rounded-lg h-min">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Location</h4>
                  <p>{BUSINESS_INFO.address}</p>
                  <p>{BUSINESS_INFO.city}, {BUSINESS_INFO.state} {BUSINESS_INFO.zip}</p>
                  <p className="text-sm text-bakery-400 mt-2">Neighborhood: Downtown Juneau</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="bg-bakery-600 p-3 rounded-lg h-min">
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Call Us</h4>
                  <p className="mb-1"><a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-white transition">{BUSINESS_INFO.phone}</a></p>
                  {BUSINESS_INFO.phoneSecondary && (
                     <p><a href={`tel:${BUSINESS_INFO.phoneSecondary}`} className="hover:text-white transition">{BUSINESS_INFO.phoneSecondary}</a></p>
                  )}
                </div>
              </div>
            </div>

            {/* Hours Table */}
            <div className="bg-stone-700/50 p-6 rounded-xl border border-stone-600">
               <div className="flex items-center gap-3 mb-4">
                 <Clock className="text-bakery-400" size={20} />
                 <h4 className="text-xl font-bold text-white">Opening Hours</h4>
               </div>
               <div className="space-y-3">
                 {HOURS.map((h, idx) => (
                   <div key={idx} className="flex justify-between border-b border-stone-600 pb-2 last:border-0 last:pb-0">
                     <span className={h.hours === 'Closed' ? 'text-stone-400' : 'text-stone-200'}>{h.day}</span>
                     <span className={h.hours === 'Closed' ? 'text-stone-500 font-medium' : 'text-bakery-300 font-bold'}>{h.hours}</span>
                   </div>
                 ))}
               </div>
            </div>
            
            <div className="mt-8 flex items-center gap-2 text-sm text-stone-400">
              <CreditCard size={16} />
              <span>We accept: Visa, Mastercard, Amex, Discover, Debit, Cash</span>
            </div>
          </div>

          {/* Map */}
          <div className="h-full min-h-[400px] rounded-xl overflow-hidden shadow-2xl relative bg-stone-700">
            {/* Using an iframe for Google Maps based on address */}
            <iframe 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(0.3) contrast(1.1)' }}
              loading="lazy" 
              allowFullScreen 
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${encodeURIComponent(BUSINESS_INFO.address + ' ' + BUSINESS_INFO.city + ' ' + BUSINESS_INFO.state)}`}
              // Since I can't use a real API key in this generated code without user providing it, I will simulate the visual with a placeholder image if the iframe fails or just use the structure. 
              // Better approach for this demo: A placeholder visual that looks like a map.
              className="absolute inset-0"
            ></iframe>
            
            {/* Fallback visual since we don't have a real API Key for the iframe above */}
            <div className="absolute inset-0 bg-stone-200 flex flex-col items-center justify-center text-stone-500">
               <img src="https://picsum.photos/seed/map/800/600" alt="Map Location" className="absolute inset-0 w-full h-full object-cover opacity-50" />
               <div className="relative bg-white p-4 rounded-full shadow-lg animate-bounce">
                  <MapPin className="text-red-500" size={32} />
               </div>
               <span className="relative z-10 bg-white/80 px-4 py-1 rounded mt-4 font-bold text-stone-800">223 Seward St, Juneau</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default InfoSection;