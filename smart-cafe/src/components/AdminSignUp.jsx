import React, { useState } from 'react';
import { registerAdmin } from '../utils/api'; 

// --- ICON SVGs (Define here or import from AdminLogin.jsx if using a utility file) ---
const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path d="M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
    <path fillRule="evenodd" d="M10 2.5c4.7 0 8.5 3.8 8.5 8.5s-3.8 8.5-8.5 8.5S1.5 15.7 1.5 10s3.8-8.5 8.5-8.5zm0 15a6.5 6.5 0 100-13 6.5 6.5 0 000 13z" clipRule="evenodd" />
  </svg>
);
const EyeSlashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M13.477 14.896A9.913 9.913 0 0110 15c-4.7 0-8.5-3.8-8.5-8.5 0-.67.09-1.32.257-1.93l-1.42 1.42a10.022 10.022 0 0015.651 0l-1.42-1.42A8.995 8.995 0 0110 13.5c-.71 0-1.39-.106-2.04-.306l3.43 3.43a2.5 2.5 0 103.54-3.54l-3.43-3.43zM4.939 4.939a.75.75 0 011.06 0l11.25 11.25a.75.75 0 01-1.06 1.06L4.939 5.999a.75.75 0 010-1.06z" clipRule="evenodd" />
  </svg>
);


export default function AdminSignUp({ onCancel }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    
    const [showPassword, setShowPassword] = useState(false); 
    const [showConfirmPassword, setShowConfirmPassword] = useState(false); 

    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);

        if (password !== confirmPassword) {
            setMessage('Passwords do not match.');
            setIsError(true);
            return;
        }

        if (password.length < 6) {
            setMessage('Password must be at least 6 characters.');
            setIsError(true);
            return;
        }

        try {
            await registerAdmin(username, password); 
            setMessage('Registration successful! Please log in.');
            setTimeout(onCancel, 2000); 
        } catch (err) {
            setMessage(err.message || 'Registration failed.');
            setIsError(true);
        }
    };

    return (
        <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-lg"
                placeholder="New staff username"
                required
              />
            </div>
            
            {/* --- PASSWORD FIELD --- */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-lg pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5 text-gray-500 hover:text-gray-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeSlashIcon /> : <EyeIcon />} {/* <--- ICON TOGGLE */}
                </button>
              </div>
            </div>
            
            {/* --- CONFIRM PASSWORD FIELD --- */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"} 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-lg pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5 text-gray-500 hover:text-gray-700"
                  aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                >
                  {showConfirmPassword ? <EyeSlashIcon /> : <EyeIcon />} {/* <--- ICON TOGGLE */}
                </button>
              </div>
            </div>
            
            {message && (
                <p className={`text-sm text-center font-medium ${isError ? 'text-red-600' : 'text-green-600'}`}>
                    {message}
                </p>
            )}

            <div className='flex space-x-3'>
                <button
                    type="submit"
                    className="flex-1 bg-amber-700 text-white py-2 rounded-lg font-semibold hover:bg-amber-800 transition shadow-md"
                >
                    Register
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    className="w-1/4 bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-300 transition shadow-md"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}