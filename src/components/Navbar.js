import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../logo.png';
import quantumLeafLogo from '../assets/quantum-leaf-logo.png';

const Navbar = () => {
    const navLinkStyle = ({ isActive }) => 
        `px-4 py-2 rounded-md transition-colors duration-300 flex items-center space-x-2 ${
            isActive ? 'bg-electric-cyan text-space-black font-semibold' : 'text-light-gray hover:text-white'
        }`;

    return (
        <nav className="bg-space-black/50 backdrop-blur-md shadow-lg w-full z-50 sticky top-0">
            <div className="container mx-auto flex justify-between items-center p-4">
                <Link to="/" className="flex items-center space-x-3">
                    <img src={logo} alt="Physics Point Logo" className="h-12 w-12" />
                    <span className="text-3xl font-extrabold text-white tracking-tight">
                        Physics Point
                    </span>
                </Link>
                <div className="hidden md:flex items-center space-x-2 text-lg font-medium">
                    <NavLink to="/" className={navLinkStyle}>Home</NavLink>
                    <NavLink to="/magazine" className={navLinkStyle}>
                        <img src={quantumLeafLogo} alt="Quantum Leaf Logo" className="h-5 w-5" />
                        <span>The Quantum Leaf</span>
                    </NavLink>
                    <NavLink to="/forum" className={navLinkStyle}>Forum</NavLink>
                </div>
            </div>
        </nav>
    );
};
export default Navbar;