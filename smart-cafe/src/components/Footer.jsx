import React from 'react';

export default function Footer() {
  return (
    /* 1. Changed bg-amber-900 to bg-[#0F0A08] to match the theme.
       2. Removed 'mt-8' to eliminate the gap between the content and the footer.
       3. Added a top border to create a subtle separation.
    */
    <footer className="w-full bg-[#0F0A08] text-gray-400 text-center py-8 border-t border-[#3d2b1f] m-0 p-0">
      <div className="flex flex-col items-center space-y-4">
        <h2 className="text-[#D2B48C] font-serif font-bold text-xl tracking-tighter">
          Smart <span className="text-white">Café</span>
        </h2>
        
        <p className="text-sm font-light tracking-widest uppercase">
          © 2025 Smart Café. Freshly Brewed with ❤️
        </p>

        {/* Optional: Add small links to fill the space like your reference images */}
        <div className="flex space-x-6 text-[10px] uppercase tracking-[0.2em] pt-4">
          <a href="#" className="hover:text-[#D2B48C] transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-[#D2B48C] transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-[#D2B48C] transition-colors">Contact Us</a>
        </div>
      </div>
    </footer>
  );
}