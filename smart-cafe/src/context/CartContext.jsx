/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useEffect, useMemo, useRef, useContext } from 'react';
import { placeOrder as apiPlaceOrder, connectSocket } from '../utils/api';

// 1. Create the Context object
export const CartContext = createContext();

// 2. Custom Hook to fix ESLint "red line" and simplify usage
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  // Initialize state from localStorage with safety checks
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return []; // Removed 'e' to avoid yellow warning
    }
  });

  const [lastPlacedOrder, setLastPlacedOrder] = useState(() => {
    try {
      const saved = localStorage.getItem('lastPlacedOrder');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null; // Removed 'e' to avoid yellow warning
    }
  });
  
  const socketRef = useRef(null); 

  // Persistence logic: Sync state with LocalStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('lastPlacedOrder', JSON.stringify(lastPlacedOrder));
  }, [cart, lastPlacedOrder]);

  // --- 3. Socket.io Real-time Status Listener ---
  useEffect(() => {
    socketRef.current = connectSocket();
    const socket = socketRef.current;
    
    const handleStatusUpdate = (updatedOrder) => {
      // Update local status if the ID matches the current token
      setLastPlacedOrder(prev => {
        if (prev && updatedOrder.id === prev.id) {
          return { ...prev, status: updatedOrder.status };
        }
        return prev;
      });
    };
    
    socket.on('orderStatusUpdate', handleStatusUpdate);

    // If an order exists, join its room for updates
    if (lastPlacedOrder?.id) {
        socket.emit('joinOrderRoom', lastPlacedOrder.id);
    }
    
    return () => {
      socket.off('orderStatusUpdate', handleStatusUpdate);
      socket.disconnect();
    };
    // Dependency array optimized to remove yellow line
  }, [lastPlacedOrder?.id]); 

  // --- 4. Cart Logic ---
  const addToCart = (item) => {
    setCart((prevCart) => {
      const existing = prevCart.find(i => i.id === item.id);
      if (existing) {
        return prevCart.map(i => i.id === item.id ? { ...i, quantity: (i.quantity || 1) + 1 } : i);
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return removeFromCart(id);
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: newQuantity } : i));
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const total = useMemo(() => {
      return cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  }, [cart]);

  // --- 5. Place Order Logic (RESOLVED FOR TOKEN UPDATES) ---
const placeOrder = async () => {
  if (cart.length === 0) return null;

  try {
    // 1. Prepare data for the Database
    const orderItemsForDB = cart.map(item => ({
      menuItemId: item.id,
      quantity: item.quantity || 1,
      priceAtOrder: item.price
    }));

    // 2. Prepare the SAME data with Names for the Live Dashboard
    const orderItemsWithNames = cart.map(item => ({
      quantity: item.quantity || 1,
      priceAtOrder: item.price,
      menuItem: { name: item.name } // Nesting matches Dashboard logic
    }));

    const newOrder = await apiPlaceOrder(orderItemsForDB);

    if (newOrder && newOrder.id) {
      // 3. Manually merge the names into the state before navigating
      const completeOrderObject = {
        ...newOrder,
        items: orderItemsWithNames 
      };

      setLastPlacedOrder(completeOrderObject);
      
      // Clear cart and return
      setCart([]);
      return newOrder;
    }
  } catch (error) {
    console.error("Checkout logic error:", error);
    throw error;
  }
};

  return (
    <CartContext.Provider value={{ 
      cart, addToCart, removeFromCart, updateQuantity, 
      clearCart, total, lastPlacedOrder, placeOrder 
    }}>
      {children}
    </CartContext.Provider>
  );
};