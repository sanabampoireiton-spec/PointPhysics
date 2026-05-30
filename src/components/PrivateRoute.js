import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useContext(AuthContext);

  // Still verifying token with server — don't redirect yet
  if (loading) {
    return (
      <div className="min-h-screen bg-space-black flex justify-center items-center">
        <p className="text-electric-cyan text-xl animate-pulse">Verifying session...</p>
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
