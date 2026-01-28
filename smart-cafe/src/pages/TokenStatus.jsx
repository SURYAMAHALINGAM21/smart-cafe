import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function TokenStatus() {
  const { lastPlacedOrder } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!lastPlacedOrder) {
      const timer = setTimeout(() => navigate('/menu'), 3000);
      return () => clearTimeout(timer);
    }
  }, [lastPlacedOrder, navigate]);

  if (!lastPlacedOrder) {
    return (
      <div className="w-full min-h-[80vh] bg-[#0F0A08] flex items-center justify-center text-[#D2B48C]">
        <h2 className="text-2xl animate-pulse">Waiting for Order Confirmation...</h2>
      </div>
    );
  }

  // Normalize status for comparisons
  const currentStatus = lastPlacedOrder.status?.toUpperCase() || 'PENDING';

  // --- NEW: Custom Alert Message Logic ---
  const getAlertMessage = () => {
    if (currentStatus === 'READY') {
      return "Your order is ready! Please come to the counter and take your order. ☕";
    }
    if (currentStatus === 'COMPLETED') {
      return "Order picked up. Thank you for visiting Smart Café! Enjoy your brew.";
    }
    if (currentStatus === 'PREPARING') {
      return "Our barista is currently crafting your selection...";
    }
    return "Order received. We will begin preparing it shortly.";
  };

  const getStatusColor = (status) => {
    if (status === 'PREPARING') return 'text-amber-500';
    if (status === 'READY') return 'text-green-500 font-bold animate-bounce';
    if (status === 'COMPLETED') return 'text-gray-500';
    return 'text-[#D2B48C]';
  };

  return (
    <div className="w-full min-h-screen bg-[#0F0A08] text-[#F5F5F5] py-20 px-8">
      <div className="max-w-3xl mx-auto bg-[#16110e] border border-[#3d2b1f] p-10 shadow-2xl relative">
        <div className="absolute top-0 left-0 w-full h-2 bg-[#8B4513]"></div>

        <div className="text-center mb-12">
          <p className="text-[#D2B48C] uppercase tracking-widest text-xs mb-2">Token Number</p>
          <h2 className="text-8xl font-serif font-bold text-white">#{lastPlacedOrder.id}</h2>
        </div>

        {/* --- NEW: Big Alert Box for READY/COMPLETED status --- */}
        {(currentStatus === 'READY' || currentStatus === 'COMPLETED') && (
          <div className={`mb-10 p-6 border-2 text-center rounded-sm transition-all duration-500 ${
            currentStatus === 'READY' ? 'bg-green-900/20 border-green-500' : 'bg-gray-800/20 border-gray-600'
          }`}>
            <p className={`text-xl font-serif italic ${currentStatus === 'READY' ? 'text-green-400' : 'text-gray-400'}`}>
              "{getAlertMessage()}"
            </p>
          </div>
        )}

        <div className="space-y-8">
          <div className="flex justify-between border-b border-[#3d2b1f] pb-4">
            <span className="text-gray-500 uppercase text-sm">Status</span>
            <span className={`font-bold uppercase tracking-widest ${getStatusColor(currentStatus)}`}>
              {currentStatus}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="relative w-full h-1 bg-[#3d2b1f]">
            <div 
              className="absolute h-full bg-[#8B4513] transition-all duration-700"
              style={{ 
                width: currentStatus === 'READY' || currentStatus === 'COMPLETED' ? '100%' : 
                       currentStatus === 'PREPARING' ? '50%' : '10%' 
              }}
            ></div>
          </div>
          
          <div className="flex justify-between text-[10px] text-gray-500 font-bold uppercase">
            <span>Received</span>
            <span>Preparing</span>
            <span>Ready</span>
          </div>
        </div>

        <button 
          onClick={() => navigate('/menu')}
          className="mt-12 w-full py-4 border border-[#3d2b1f] text-gray-400 hover:text-white transition-all uppercase text-xs tracking-widest"
        >
          Order Something Else
        </button>
      </div>
    </div>
  );
}