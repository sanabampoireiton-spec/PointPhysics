import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md w-full z-10 sticky top-0">
      <div className="container mx-auto flex justify-between items-center p-3">
        <Link to="/" className="text-2xl font-bold text-charcoal">
          Physics Point
        </Link>
        <div className="flex items-center space-x-2 text-charcoal text-lg">
          <Link to="/" className="px-4 py-2 rounded-md hover:bg-seafoam-green hover:text-white transition-colors">Home</Link>
          <Link to="/magazine" className="px-4 py-2 rounded-md hover:bg-seafoam-green hover:text-white transition-colors">The Quantum Leaf</Link>
          <Link to="/forum" className="px-4 py-2 rounded-md hover:bg-seafoam-green hover:text-white transition-colors">Forum</Link> {/* Add Forum Link */}
          <Link to="/login" className="bg-mint-cream px-4 py-2 rounded-md hover:bg-seafoam-green transition-colors">Login</Link>
          <Link to="/register" className="bg-sage-green text-white px-4 py-2 rounded-md hover:bg-charcoal transition-colors">Register</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;