import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const { cart } = useContext(CartContext);
  const { isAdmin, logout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const cartItemCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  
  const navLinks = [
    { name: 'Menu', path: '/menu' },
    { name: 'Cart', path: '/cart', count: cartItemCount },
    { name: 'Token Status', path: '/token-status' }, // Match your App.jsx path
  ];

  if (isAdmin) {
    navLinks.push({ name: 'Dashboard', path: '/admin-dashboard', special: true });
  }

  return (
    /* Changed bg-amber-900 to bg-[#0F0A08] to match Home Theme */
    /* Removed large padding to tighten the header-content connection */
    <nav className="bg-[#0F0A08] text-white py-4 border-b border-[#3d2b1f] sticky top-0 z-50 w-full m-0 p-0">
      
      {/* CRITICAL CHANGE: Removed "container mx-auto" 
          Added "px-6 md:px-12" to match the Home page content padding 
      */}
      <div className="w-full flex justify-between items-center px-6 md:px-12">
        
        <Link to="/" className="text-2xl font-serif font-bold tracking-tighter hover:text-[#D2B48C] transition-colors">
          Smart <span className="text-[#D2B48C]">Café</span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest font-bold items-center">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`relative hover:text-[#D2B48C] transition-colors ${link.special ? 'text-[#D2B48C]' : 'text-gray-300'}`}
            >
              {link.name}
              {link.count > 0 && (
                <span className="absolute -top-3 -right-4 bg-[#8B4513] text-[10px] text-white rounded-full h-5 w-5 flex items-center justify-center border border-[#0F0A08]">
                  {link.count}
                </span>
              )}
            </Link>
          ))}
          
          {!isAdmin ? (
            <Link to="/admin-login" className="bg-[#8B4513] text-white px-6 py-2 rounded-sm hover:bg-[#A0522D] transition-all ml-4">
              Staff Login
            </Link>
          ) : (
            <button onClick={logout} className="bg-red-900/50 border border-red-800 text-white px-6 py-2 rounded-sm hover:bg-red-800 transition-all ml-4">
              Logout
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-[#D2B48C]">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
          </svg>
        </button>
      </div>

      {/* Mobile Menu Content */}
      {isOpen && (
        <div className="md:hidden bg-[#16110e] border-b border-[#3d2b1f] p-6 space-y-4 animate-fade-in-down">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              onClick={() => setIsOpen(false)}
              className="block text-gray-300 hover:text-[#D2B48C] font-bold uppercase tracking-widest text-sm"
            >
              {link.name}
              {link.count > 0 && <span className="ml-2 bg-[#8B4513] px-2 py-0.5 rounded-full text-xs">{link.count}</span>}
            </Link>
          ))}
          {!isAdmin ? (
            <Link to="/admin-login" onClick={() => setIsOpen(false)} className="block bg-[#8B4513] text-center py-3 text-white font-bold uppercase text-xs tracking-widest">
              Staff Login
            </Link>
          ) : (
            <button onClick={logout} className="block w-full bg-red-900/50 py-3 text-white font-bold uppercase text-xs">
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}