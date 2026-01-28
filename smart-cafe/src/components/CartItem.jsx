import React from 'react';

export default function CartItem({ item, removeFromCart, addToCart }) {
  const handleIncrement = () => {
    addToCart(item); 
  };

  const handleDecrement = () => {
    removeFromCart(item.id); 
  };

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-xl shadow-lg mb-3 border border-amber-100 transition hover:shadow-xl">
      
      {/* Item Details */}
      <div className="flex flex-col mb-3 sm:mb-0">
        <span className="text-lg font-semibold text-amber-900">{item.name}</span>
        <span className="text-sm text-gray-500">@ ₹{item.price} per item</span>
      </div>
      
      {/* Quantity and Subtotal */}
      <div className="flex items-center space-x-6 w-full sm:w-auto">
        {/* Quantity Controls */}
        <div className="flex items-center border border-gray-300 rounded-lg">
          <button onClick={handleDecrement} className="px-3 py-1 text-xl font-bold text-red-600 hover:bg-gray-100 rounded-l-lg transition">-</button>
          <span className="px-3 py-1 font-bold text-lg border-x border-gray-300 w-10 text-center">{item.quantity}</span>
          <button onClick={handleIncrement} className="px-3 py-1 text-xl font-bold text-green-600 hover:bg-gray-100 rounded-r-lg transition">+</button>
        </div>
        
        {/* Subtotal */}
        <span className="font-bold text-xl text-amber-700 w-24 text-right">
          ₹{(item.price * item.quantity).toFixed(2)}
        </span>
      </div>
    </div>
  );
}