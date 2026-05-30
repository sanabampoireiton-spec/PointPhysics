import React, { createContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const API = 'https://physics-point-backend.onrender.com';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
    navigate('/login');
  }, [navigate]);

  const loadUser = useCallback(async () => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      try {
        const res = await fetch(`${API}/api/users/auth`, {
          headers: { 'x-auth-token': storedToken },
        });
        if (!res.ok) throw new Error('Auth failed');
        const userData = await res.json();
        setUser(userData);
        setIsAuthenticated(true);
      } catch {
        logout();
      }
    }
    setLoading(false);
  }, [logout]);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const login = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    loadUser();
  };

  // Convenience role helpers
  const isAdmin = user?.role === 'admin';
  const isModerator = user?.role === 'moderator' || user?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{ token, user, isAuthenticated, loading, login, logout, isAdmin, isModerator }}
    >
      {children}
    </AuthContext.Provider>
  );
};
