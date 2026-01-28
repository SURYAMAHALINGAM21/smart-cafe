import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Assets (Keep these imports as they are)
import coffeeImg from '../assets/images/cappuccino.jpg'; 
import teaImg from '../assets/images/ginger-chai.jpg';       
import biscuitImg from '../assets/images/oatmeal-cookies.jpg'; 

const backgroundImages = [
  'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop',
];

export default function Home() {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const offerings = [
    { title: 'Coffee', img: coffeeImg, desc: 'Rich, aromatic blends for the perfect start.' },
    { title: 'Tea', img: teaImg, desc: 'Traditional spiced chai and herbal infusions.' },
    { title: 'Biscuits', img: biscuitImg, desc: 'Crunchy companions for your favorite brew.' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    /* Force the main container to match the signature section color exactly */
    <div className="w-full bg-[#0F0A08] text-[#F5F5F5] overflow-x-hidden min-h-screen">
      
      {/* 1. HERO SECTION - Using h-screen and relative positioning */}
      <section className="relative h-screen w-full flex items-center justify-center text-center overflow-hidden">
        {/* Animated Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] scale-110"
          style={{ backgroundImage: `url(${backgroundImages[currentImageIndex]})` }}
        ></div>
        
        {/* 2. OVERLAY FIX: The gradient must end at 100% opacity of #0F0A08 to hide the gap */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[#0F0A08]"></div>
        
        <div className="relative z-10 px-6 max-w-4xl">
          <h1 className="text-7xl md:text-9xl font-serif font-bold mb-6 tracking-tighter text-white">
            Smart <span className="text-[#D2B48C]">Café</span>
          </h1>
          <p className="text-xl md:text-2xl mb-12 font-light italic text-gray-300 tracking-wide">
            "Digital Convenience, Traditional Brew."
          </p>
          <button 
            onClick={() => navigate('/menu')}
            className="px-16 py-5 bg-[#8B4513] hover:bg-[#A0522D] text-white font-bold uppercase tracking-[0.3em] transition-all duration-500 shadow-2xl"
          >
            Explore Menu
          </button>
        </div>
      </section>

      {/* 3. SIGNATURE SECTION - Added -mt-1 (negative margin) to close the gap line */}
      <section className="relative w-full py-32 px-10 md:px-24 bg-[#0F0A08] -mt-1 z-20"> 
        <div className="text-center mb-24">
          <h2 className="text-5xl font-serif font-bold text-[#D2B48C]">Our Signature Selection</h2>
          <div className="h-1 w-20 bg-[#8B4513] mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-7xl mx-auto">
          {offerings.map((item) => (
            <div key={item.title} className="group flex flex-col items-center text-center">
              <div className="relative mb-10 overflow-hidden rounded-full border-4 border-[#3d2b1f] p-4 group-hover:border-[#8B4513] transition-all duration-700">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-64 h-64 rounded-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
              </div>
              <h3 className="text-3xl font-serif font-bold text-white mb-4 tracking-wide">{item.title}</h3>
              <p className="text-gray-500 text-base leading-relaxed max-w-xs italic font-light">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}