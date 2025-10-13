import React from 'react';
import { Navigate } from 'react-router-dom';

// This component acts as a gatekeeper for protected pages
const PrivateRoute = ({ children }) => {
  // Check if a login token exists in the browser's local storage
  const isAuthenticated = localStorage.getItem('token');

  // If a token exists, the user is authenticated, so show the requested page.
  // If not, redirect the user to the login page.
  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default PrivateRoute;