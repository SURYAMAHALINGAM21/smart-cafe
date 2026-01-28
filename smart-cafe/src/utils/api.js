import axios from 'axios';
import io from 'socket.io-client';

// --- Configuration ---
// These constants define where your React frontend connects.
const API_BASE_URL = 'http://localhost:3001/api'; 
const SOCKET_SERVER_URL = 'http://localhost:3001';

// Configure Axios instance for HTTP communication
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Helper function to attach the Admin's JWT Token for authenticated requests
const getAuthHeaders = () => {
    const token = localStorage.getItem('adminToken');
    return token ? { Authorization: `Bearer ${token}` } : {};
};


// -----------------------------------------------------------
// --- 1. Customer API Calls (Unauthenticated) ---
// -----------------------------------------------------------

/**
 * Fetches the available menu items from the database.
 */
export const getMenu = async () => {
  try {
    const response = await api.get('/menu');
    return response.data;
  } catch (error) { 
    console.error('API Error [getMenu]:', error);
    const errorMessage = error.response?.data?.message || "Failed to fetch menu items.";
    throw new Error(errorMessage);
  }
};

/**
 * Sends the cart contents to the backend for transaction processing.
 */
export const placeOrder = async (orderItems) => {
  try {
    const response = await api.post('/orders', orderItems); 
    return response.data; 
  } catch (error) { 
    console.error('API Error [placeOrder]:', error.response || error);
    const errorMessage = error.response?.data?.message || "Order placement failed.";
    throw new Error(errorMessage);
  }
};


// -----------------------------------------------------------
// --- 2. Admin API Calls (Authenticated) ---
// -----------------------------------------------------------

/**
 * FIXED: Real admin login that communicates with your Node.js/MySQL backend.
 * This replaces the "dummy" hardcoded check.
 */
export const loginAdmin = async (username, password) => {
  try {
    const response = await api.post('/auth/login', { username, password });
    
    if (response.data.success) {
      // If your backend sends a token, store it here
      if (response.data.token) {
        localStorage.setItem('adminToken', response.data.token);
      }
      // Store user info for UI display
      localStorage.setItem('adminUser', JSON.stringify(response.data.user));
    }
    return response.data; 
  } catch (error) {
    console.error('API Error [loginAdmin]:', error);
    const errorMessage = error.response?.data?.message || "Login failed. Invalid user or password.";
    throw new Error(errorMessage);
  }
};

/**
 * Registers a new admin/staff user in the MySQL database.
 */
export const registerAdmin = async (username, password) => {
    try {
        // This calls the app.post('/api/auth/register') in your server.js
        const response = await api.post('/auth/register', { username, password });
        return response.data; 
    } catch (error) {
        console.error('API Error [registerAdmin]:', error);
        const errorMessage = error.response?.data?.message || "Registration failed.";
        throw new Error(errorMessage);
    }
};

/**
 * Fetches all active orders for the dashboard.
 */
export const getAllOrders = async () => {
    try {
        const response = await api.get('/orders/active', { 
            headers: getAuthHeaders() 
        });
        return response.data;
    } catch (error) {
        console.error('API Error [getAllOrders]:', error);
        throw new Error("Failed to fetch active orders.");
    }
};

/**
 * Updates an order status (Admin Action).
 */
export const updateOrderStatus = async (orderId, newStatus) => {
    try {
        const response = await api.put(`/orders/${orderId}/status`, 
            { status: newStatus }, 
            { headers: getAuthHeaders() }
        );
        return response.data;
    } catch (error) {
        console.error('API Error [updateOrderStatus]:', error);
        throw new Error("Failed to update status.");
    }
};


// -----------------------------------------------------------
// --- 3. Socket.io Setup (Real-time) ---
// -----------------------------------------------------------

/**
 * Establishes the persistent Socket.io connection for real-time updates.
 */
export const connectSocket = () => {
  const socket = io(SOCKET_SERVER_URL, { 
      transports: ['websocket', 'polling'], 
      reconnectionAttempts: 5
  });
  
  socket.on('connect', () => { 
    console.log(`Socket ID: ${socket.id} connected to backend.`); 
  });
  
  return socket;
};