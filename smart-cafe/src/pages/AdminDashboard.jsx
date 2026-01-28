import React, { useContext, useEffect, useState, useRef } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { getAllOrders, updateOrderStatus, connectSocket } from '../utils/api';

export default function AdminDashboard() {
  const { isAdmin, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [apiLoading, setApiLoading] = useState(true);
  const [error, setError] = useState(null); // Resolved: Now used in the JSX below

  const socketRef = useRef(null);

  // --- 1. Authentication and Redirect ---
  useEffect(() => {
    if (!loading && !isAdmin) {
      navigate('/admin/login');
    }
  }, [isAdmin, loading, navigate]);

  // --- 2. Initial Data Fetch ---
  useEffect(() => {
    const fetchOrders = async () => {
      if (isAdmin) {
        try {
          setApiLoading(true);
          const data = await getAllOrders();
          setOrders(data);
          setApiLoading(false);
        } catch (err) {
          // Resolved: Using 'err' to set error state
          setError(err.message || "Failed to fetch active orders.");
          setApiLoading(false);
        }
      }
    };
    fetchOrders();
  }, [isAdmin]);

  // --- 3. Real-Time Socket.io Listener ---
 useEffect(() => {
  if (isAdmin) {
    socketRef.current = connectSocket();
    const socket = socketRef.current;

    // Listen for connection
    socket.on('connect', () => {
      console.log("Admin Dashboard Socket Connected:", socket.id);
      socket.emit('joinAdminDashboard');
    });

    const handleOrderUpdate = (updatedOrder) => {
      if (!updatedOrder || !updatedOrder.id) return;
      setOrders(prevOrders => {
        const existingIndex = prevOrders.findIndex(o => o.id === updatedOrder.id);
        const status = updatedOrder.status?.toUpperCase();

        if (status === 'COMPLETED' || status === 'CANCELLED') {
          return prevOrders.filter(o => o.id !== updatedOrder.id);
        } else if (existingIndex > -1) {
          return prevOrders.map(o => o.id === updatedOrder.id ? { ...o, ...updatedOrder } : o);
        } else if (status === 'PENDING') {
          return [updatedOrder, ...prevOrders];
        }
        return prevOrders;
      });
    };

    socket.on('newOrder', handleOrderUpdate);
    socket.on('orderStatusUpdate', handleOrderUpdate);

    // CLEANUP FIX: Only disconnect if the socket exists
    return () => {
      if (socket) {
        socket.off('connect');
        socket.off('newOrder', handleOrderUpdate);
        socket.off('orderStatusUpdate', handleOrderUpdate);
        
        // This check prevents the "closed before established" warning
        if (socket.connected) {
          socket.disconnect();
        }
      }
    };
  }
}, [isAdmin]);

  // --- 4. Handlers ---
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus.toUpperCase());
    } catch (err) {
      // Resolved: Using 'err' to provide feedback
      console.error("Update failed:", err);
      setError(`Failed to update status for order ${orderId}.`);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toUpperCase()) {
      case 'PENDING': return 'bg-yellow-400 text-yellow-900';
      case 'PREPARING': return 'bg-blue-400 text-blue-900';
      case 'READY': return 'bg-green-600 text-white font-extrabold';
      default: return 'bg-gray-100 text-gray-500';
    }
  };

  // --- 5. Render Output ---
  if (loading || apiLoading) {
    return <div className="text-center py-20 text-red-700 text-2xl font-semibold">Loading Dashboard...</div>;
  }

  if (!isAdmin) return null;

  return (
    <div className="p-4 sm:p-6 bg-white rounded-2xl shadow-2xl min-h-full border-4 border-red-100">
      <h2 className="text-3xl sm:text-4xl font-bold text-red-700 mb-6 border-b-4 border-red-300 pb-2">
        <span className="mr-2">☕</span> Live Order Queue
      </h2>
      
      {/* ESLINT RESOLVED: 'error' is now displayed in the UI */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-600 p-4 mb-6 flex justify-between items-center text-red-800">
          <p className="font-bold">⚠️ {error}</p>
          <button onClick={() => setError(null)} className="font-bold text-xl">✕</button>
        </div>
      )}

      {orders.length === 0 ? (
        <p className="text-xl text-gray-500 py-10 text-center">🎉 All clear! No active orders.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 shadow-lg rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Token</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-red-50 transition">
                  <td className="px-6 py-4 whitespace-nowrap text-xl font-extrabold text-red-800">#{order.id}</td>
                  
                  {/* FIXED ITEMS COLUMN: Robust mapping to display names */}
                  <td className="px-6 py-4 text-sm text-gray-700">
                    <ul className="list-disc list-inside space-y-0.5">
                      {order.items?.map((item, index) => {
                        // Troubleshooting log
                        console.log(`Order ${order.id} Item Data:`, item);
                        return (
                          <li key={index} className="text-xs font-bold text-red-900">
                            {/* Tries all possible property names to find the item name */}
                            {(item.menuItem?.name || item.name || item.itemName || 'Coffee Item')} (x{item.quantity})
                          </li>
                        );
                      })}
                    </ul>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap font-bold text-lg text-red-700">
                    ₹{parseFloat(order.totalAmount)?.toFixed(2)}
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(order.status)}`}>
                      {order.status?.toUpperCase()}
                    </span>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap space-y-1">
                    <div className="flex flex-col space-y-1">
                        <button 
                            onClick={() => handleStatusChange(order.id, 'PREPARING')} 
                            className="bg-blue-500 text-white px-2 py-1 rounded text-xs hover:bg-blue-600 transition disabled:opacity-50"
                            disabled={['PREPARING', 'READY'].includes(order.status?.toUpperCase())}
                        >
                            Start Preparing
                        </button>
                        <button 
                            onClick={() => handleStatusChange(order.id, 'READY')} 
                            className="bg-green-500 text-white px-2 py-1 rounded text-xs hover:bg-green-600 transition disabled:opacity-50"
                            disabled={order.status?.toUpperCase() === 'READY'}
                        >
                            Mark Ready
                        </button>
                        <button 
                            onClick={() => handleStatusChange(order.id, 'COMPLETED')} 
                            className="bg-gray-500 text-white px-2 py-1 rounded text-xs hover:bg-gray-600 transition mt-2"
                        >
                            Mark Completed
                        </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}