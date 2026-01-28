import React from 'react';
import { useCart } from '../context/CartContext'; // Using custom hook for better state access
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, total, placeOrder } = useCart();
  const navigate = useNavigate();

  // The critical logic to generate the token
  const handleCheckout = async () => {
    try {
      // 1. Send data to MySQL and wait for the new order ID
      const newOrder = await placeOrder(); 
      
      // 2. Only navigate if the order was successfully created in the database
      if (newOrder) {
        navigate('/token-status');
      }
    } catch (error) {
      console.error("Checkout failed:", error);
      alert("Could not generate token. Please check your connection.");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="w-full min-h-[70vh] bg-[#0F0A08] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-4xl font-serif font-bold text-[#D2B48C] mb-6">Your Cart is Empty</h2>
        <p className="text-gray-400 mb-10 italic">"Good coffee is meant to be shared. Add some to your tray!"</p>
        <button 
          onClick={() => navigate('/menu')}
          className="px-12 py-4 bg-[#8B4513] text-white font-bold uppercase tracking-widest hover:bg-[#A0522D] transition-all duration-300"
        >
          View Menu
        </button>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#0F0A08] text-[#F5F5F5] py-20 px-8 md:px-24">
      <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#D2B48C] mb-16 text-center">Your Selection</h2>
      
      <div className="max-w-5xl mx-auto space-y-8">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center justify-between bg-[#16110e] border border-[#3d2b1f] p-8 hover:border-[#8B4513] transition-all duration-500 rounded-sm">
            <div className="flex items-center space-x-8">
              <img src={item.image} alt={item.name} className="w-28 h-28 object-cover rounded-sm border border-[#3d2b1f]" />
              <div>
                <h3 className="text-2xl font-serif font-bold text-white">{item.name}</h3>
                <p className="text-[#D2B48C] text-lg font-bold mt-2">₹{item.price}</p>
              </div>
            </div>

            <div className="flex items-center space-x-12">
              <div className="flex items-center border border-[#3d2b1f] bg-[#0F0A08] rounded-sm">
                <button 
                  onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)} 
                  className="px-4 py-2 text-gray-400 hover:text-[#D2B48C] transition-colors"
                >
                  -
                </button>
                <span className="px-6 py-2 border-x border-[#3d2b1f] text-white font-mono">
                  {item.quantity || 1}
                </span>
                <button 
                  onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)} 
                  className="px-4 py-2 text-gray-400 hover:text-[#D2B48C] transition-colors"
                >
                  +
                </button>
              </div>

              <button 
                onClick={() => removeFromCart(item.id)} 
                className="text-red-900 hover:text-red-500 transition-colors uppercase text-xs font-bold tracking-widest"
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <div className="mt-16 p-12 bg-[#16110e] border border-[#3d2b1f] shadow-2xl">
          <div className="flex justify-between items-center mb-10 pb-6 border-b border-[#3d2b1f]">
            <span className="text-2xl font-serif text-gray-400 italic">Order Total:</span>
            <span className="text-5xl font-serif font-bold text-[#D2B48C]">₹{total}</span>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6">
            <button 
              onClick={clearCart} 
              className="flex-1 py-5 border border-[#3d2b1f] text-gray-500 hover:text-white hover:border-gray-500 uppercase font-bold tracking-[0.2em] transition-all"
            >
              Clear Tray
            </button>
            <button 
              onClick={handleCheckout} // Fixed: Now calls handleCheckout instead of direct navigate
              className="flex-[2] py-5 bg-[#8B4513] text-white uppercase font-bold tracking-[0.2em] hover:bg-[#A0522D] shadow-[0_10px_30px_rgba(139,69,19,0.3)] transition-all"
            >
              Checkout & Get Token
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}