import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Create the context
export const AuthContext = createContext();

// Create the provider component
export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Function to load the user's data if a token exists
  const loadUser = async () => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      try {
        const res = await fetch('https://physics-point-backend.onrender.com/api/users/auth', {
          method: 'GET',
          headers: { 'x-auth-token': storedToken },
        });

        if (!res.ok) throw new Error('Auth failed');

        const userData = await res.json();
        setUser(userData);
        setIsAuthenticated(true);
      } catch (error) {
        logout(); // If token is invalid, log the user out
      }
    }
    setLoading(false);
  };

  // Run loadUser when the app starts
  useEffect(() => {
    loadUser();
  }, []);

  // Login function
  const login = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    loadUser(); // Load user data after setting token
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
    navigate('/login'); // Redirect to login page after logout
  };

  return (
    <AuthContext.Provider value={{ token, user, isAuthenticated, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};