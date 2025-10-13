import React from 'react';
import { Link } from 'react-router-dom';
import quantumLeafLogo from '../assets/quantum-leaf-logo.png'; 

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md w-full z-10 sticky top-0">
      <div className="container mx-auto flex justify-between items-center p-3">
        <Link to="/" className="text-2xl font-bold text-charcoal">Physics Point</Link>
        <div className="flex items-center space-x-2 text-charcoal text-lg">
          <Link to="/" className="px-4 py-2 rounded-md hover:bg-seafoam-green hover:text-white transition-colors">Home</Link>
          <Link to="/magazine" className="flex items-center space-x-2 px-4 py-2 rounded-md hover:bg-seafoam-green hover:text-white transition-colors">
            <img src={quantumLeafLogo} alt="Quantum Leaf Logo" className="h-5 w-5 object-contain" />
            <span>The Quantum Leaf</span>
          </Link>
          <Link to="/forum" className="px-4 py-2 rounded-md hover:bg-seafoam-green hover:text-white transition-colors">Forum</Link>
          {/* Login and Register links are now removed */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;