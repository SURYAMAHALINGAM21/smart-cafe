import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import AdminSignUp from '../components/AdminSignUp';

// --- ICON SVGs ---
// Eye icon (Visible)
const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path d="M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
    <path fillRule="evenodd" d="M10 2.5c4.7 0 8.5 3.8 8.5 8.5s-3.8 8.5-8.5 8.5S1.5 15.7 1.5 10s3.8-8.5 8.5-8.5zm0 15a6.5 6.5 0 100-13 6.5 6.5 0 000 13z" clipRule="evenodd" />
  </svg>
);
// Eye Slash icon (Hidden)
const EyeSlashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M13.477 14.896A9.913 9.913 0 0110 15c-4.7 0-8.5-3.8-8.5-8.5 0-.67.09-1.32.257-1.93l-1.42 1.42a10.022 10.022 0 0015.651 0l-1.42-1.42A8.995 8.995 0 0110 13.5c-.71 0-1.39-.106-2.04-.306l3.43 3.43a2.5 2.5 0 103.54-3.54l-3.43-3.43zM4.939 4.939a.75.75 0 011.06 0l11.25 11.25a.75.75 0 01-1.06 1.06L4.939 5.999a.75.75 0 010-1.06z" clipRule="evenodd" />
  </svg>
);


export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showSignUp, setShowSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // State for password visibility

  const { login, isAdmin, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAdmin && !loading) {
      navigate('/admin'); 
    }
  }, [isAdmin, loading, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = await login(username, password);
    if (!result.success) {
      setError(result.message || 'Login failed. Please check your credentials.');
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-amber-800 text-2xl font-semibold">Loading authentication...</div>;
  }

  if (isAdmin) {
      return null;
  }

  return (
    <div className="flex items-center justify-center min-h-[70vh] px-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border-4 border-amber-300">
        
        <h2 className="text-3xl font-bold text-amber-800 text-center mb-6">
          {showSignUp ? 'Admin Sign Up' : 'Admin Login'}
        </h2>

        {showSignUp ? (
          <AdminSignUp onCancel={() => setShowSignUp(false)} />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-amber-500 focus:border-amber-500 text-lg"
                placeholder="admin"
                required
              />
            </div>
            
            {/* --- PASSWORD FIELD WITH TOGGLE --- */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"} // DYNAMIC TYPE
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-amber-500 focus:border-amber-500 text-lg pr-10"
                  placeholder="password"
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
            {/* --- END PASSWORD FIELD --- */}

            {error && <p className="text-red-600 text-sm text-center">{error}</p>}
            
            <button
              type="submit"
              className="w-full bg-amber-700 text-white py-3 px-4 rounded-lg font-semibold text-lg hover:bg-amber-800 transition shadow-lg"
            >
              Login
            </button>
          </form>
        )}

        <div className="mt-4 text-center">
            <button 
                onClick={() => setShowSignUp(!showSignUp)}
                className="text-sm text-amber-600 hover:text-amber-800"
            >
                {showSignUp ? 'Already registered? Log in' : 'Need a staff account? Sign Up'}
            </button>
        </div>

      </div>
    </div>
  );
}