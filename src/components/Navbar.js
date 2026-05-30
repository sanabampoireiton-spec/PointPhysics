import React, { useContext, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import logo from '../logo.png';
import quantumLeafLogo from '../assets/quantum-leaf-logo.png';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkStyle = ({ isActive }) =>
    `px-4 py-2 rounded-md transition-colors duration-300 flex items-center space-x-2 ${
      isActive ? 'bg-electric-cyan text-space-black font-semibold' : 'text-light-gray hover:text-white'
    }`;

  return (
    <nav className="bg-space-black/50 backdrop-blur-md shadow-lg w-full z-50 sticky top-0">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3">
          <img src={logo} alt="Physics Point Logo" className="h-12 w-12" />
          <span className="text-3xl font-extrabold text-white tracking-tight">Physics Point</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center space-x-2 text-lg font-medium">
          <NavLink to="/" className={navLinkStyle}>Home</NavLink>
          <NavLink to="/magazine" className={navLinkStyle}>
            <img src={quantumLeafLogo} alt="Quantum Leaf" className="h-5 w-5" />
            <span>The Quantum Leaf</span>
          </NavLink>
          <NavLink to="/forum" className={navLinkStyle}>Forum</NavLink>

          {isAuthenticated ? (
            <>
              <span className="text-electric-cyan font-semibold px-4">
                {user?.name}
              </span>
              <button
                onClick={logout}
                className="px-4 py-2 rounded-md text-light-gray hover:text-white border border-deep-blue hover:border-electric-cyan transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={navLinkStyle}>Login</NavLink>
              <NavLink
                to="/register"
                className="px-4 py-2 rounded-md bg-electric-cyan text-space-black font-semibold hover:opacity-80 transition-opacity"
              >
                Register
              </NavLink>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-space-black border-t border-deep-blue px-4 pb-4 flex flex-col space-y-2 text-lg">
          <NavLink to="/" className={navLinkStyle} onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/magazine" className={navLinkStyle} onClick={() => setMenuOpen(false)}>
            The Quantum Leaf
          </NavLink>
          <NavLink to="/forum" className={navLinkStyle} onClick={() => setMenuOpen(false)}>Forum</NavLink>
          {isAuthenticated ? (
            <>
              <span className="text-electric-cyan font-semibold px-4 py-2">{user?.name}</span>
              <button
                onClick={() => { logout(); setMenuOpen(false); }}
                className="text-left px-4 py-2 text-light-gray hover:text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={navLinkStyle} onClick={() => setMenuOpen(false)}>Login</NavLink>
              <NavLink to="/register" className={navLinkStyle} onClick={() => setMenuOpen(false)}>Register</NavLink>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
