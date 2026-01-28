import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import TokenStatus from './pages/TokenStatus';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard'; // Added this import

export default function App() {
  return (
    /* flex-col ensures the Footer stays at the bottom even on short pages */
    <div className="w-full min-h-screen bg-[#0F0A08] flex flex-col m-0 p-0 overflow-x-hidden">
      <Navbar />
      
      {/* The 'flex-grow' ensures the main content fills the screen.
          The 'w-full m-0 p-0' removes the white "marked space" or gaps 
          between the header and your page content.
      */}
      <main className="flex-grow w-full m-0 p-0">
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<Home />} />
          
          {/* Menu Page */}
          <Route path="/menu" element={<Menu />} />
          
          {/* Cart Page */}
          <Route path="/cart" element={<Cart />} />
          
          {/* FIXED ROUTE: Changed from '/token' to '/token-status' 
              to match your browser console logs and component name.
          */}
          <Route path="/token-status" element={<TokenStatus />} />
          
          {/* Staff Login */}
          <Route path="/admin-login" element={<AdminLogin />} />
          
          {/* NEW ROUTE: Added the Admin Dashboard so it is 
              no longer a black screen.
          */}
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}