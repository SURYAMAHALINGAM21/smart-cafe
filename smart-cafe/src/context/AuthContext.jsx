/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useEffect, useContext } from 'react';
import { loginAdmin } from '../utils/api';

// 1. Create the Context object
export const AuthContext = createContext();

// 2. Custom Hook to fix ESLint "red line" and simplify usage
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true); // Initial check loading
  const [user, setUser] = useState(null);

  // Check if admin is already logged in on page load
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('adminUser');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
        setIsAdmin(true);
      }
    } catch {
      // Empty catch block to avoid yellow lines
    } finally {
      setLoading(false); // Finish initial check
    }
  }, []);

  /**
   * Real Login Function
   * Communicates with Backend and manages loading state
   */
  const login = async (username, password) => {
    setLoading(true); // Trigger loading screen
    try {
      const data = await loginAdmin(username, password);

      if (data.success) {
        setIsAdmin(true);
        setUser(data.user);
        localStorage.setItem('adminUser', JSON.stringify(data.user));
        return { success: true };
      } else {
        return { success: false, message: data.message || "Invalid credentials" };
      }
    } catch (error) {
      console.error("Login Error:", error);
      return { success: false, message: error.message || "Server error" };
    } finally {
      // CRITICAL: Ensure loading is set to false so the UI updates
      setLoading(false); 
    }
  };

  const logout = () => {
    localStorage.removeItem('adminUser');
    localStorage.removeItem('adminToken');
    setIsAdmin(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAdmin, login, logout, loading, user }}>
      {children}
    </AuthContext.Provider>
  );
};