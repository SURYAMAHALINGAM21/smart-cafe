import React, { useState, useContext } from 'react';
import { menuItems } from '../data/menuData'; 
import { CartContext } from '../context/CartContext';

export default function Menu() {
  const { addToCart } = useContext(CartContext);
  const [selectedCategory, setSelectedCategory] = useState('Coffee');
  const CATEGORIES = ['Coffee', 'Tea', 'Biscuits'];

  const filteredItems = menuItems.filter(item => item.category === selectedCategory);

  return (
    <div className="w-full min-h-screen bg-[#0F0A08] text-[#F5F5F5] overflow-x-hidden">
      
      {/* Page Header with Spacious Padding */}
      <div className="w-full border-b border-[#3d2b1f] py-20 px-10 md:px-24">
        <h2 className="text-5xl font-serif font-bold text-[#D2B48C]">Signature Menu</h2>
        <p className="text-gray-500 mt-4 text-lg italic font-light">Handcrafted blends for the coffee connoisseur.</p>
      </div>

      <div className="w-full py-12 px-10 md:px-24">
        {/* Filter Navigation */}
        <div className="flex flex-wrap gap-8 mb-20">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-14 py-3 border font-bold tracking-widest transition-all duration-500 ${
                selectedCategory === cat 
                  ? 'bg-[#8B4513] border-[#8B4513] text-white shadow-lg' 
                  : 'bg-transparent border-[#3d2b1f] text-gray-500 hover:text-[#D2B48C] hover:border-[#D2B48C]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid - High Spacing (gap-12) and Internal Padding (p-8) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12 pb-32">
          {filteredItems.map((item) => (
            <div key={item.id} className="group flex flex-col bg-[#16110e] border border-[#3d2b1f] overflow-hidden hover:border-[#8B4513] transition-all duration-500">
              <div className="relative h-72 overflow-hidden">
                 <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" 
                 />
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-serif font-bold text-white mb-2 group-hover:text-[#D2B48C] transition-colors">
                  {item.name}
                </h3>
                <p className="text-gray-600 text-[10px] uppercase tracking-[0.2em] mb-8 font-light">
                  {item.category}
                </p>
                
                <div className="mt-auto flex justify-between items-center pt-6 border-t border-[#3d2b1f]">
                  <span className="text-3xl font-light text-[#D2B48C]">₹{item.price}</span>
                  <button 
                    onClick={() => addToCart(item)}
                    className="px-8 py-2 border border-[#8B4513] text-[#D2B48C] hover:bg-[#8B4513] hover:text-white transition-all text-xs uppercase font-bold tracking-widest"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}