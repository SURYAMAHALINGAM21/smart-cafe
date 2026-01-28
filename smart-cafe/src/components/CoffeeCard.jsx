import React from 'react';

export default function CoffeeCard({ coffee, addToCart }) {
  return (
    <div className="bg-white rounded-xl shadow-xl overflow-hidden flex flex-col hover:shadow-2xl transition duration-500 ease-in-out transform hover:-translate-y-1">
      <img 
        src={coffee.image || 'https://via.placeholder.com/400x250?text=Fresh+Coffee'} 
        alt={coffee.name} 
        className="h-48 w-full object-cover transition duration-300 hover:opacity-90" 
      />
      <div className="p-4 flex-1 flex flex-col">
        <h2 className="text-xl font-bold text-amber-900 mb-1">{coffee.name}</h2>
        <p className="text-gray-600 text-sm flex-1 mb-3">{coffee.description}</p>
        
        <div className="flex justify-between items-center mt-3 pt-3 border-t border-amber-100">
          <span className="text-2xl font-extrabold text-amber-700">₹{coffee.price}</span>
          <button 
            onClick={() => addToCart(coffee)} 
            className="bg-amber-700 text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-amber-800 transition duration-300 flex items-center space-x-1 text-sm sm:text-base"
          >
            <span>Add</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 hidden sm:block" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}