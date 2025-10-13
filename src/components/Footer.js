import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../logo.png';

const Footer = () => {
  return (
    <footer className="bg-charcoal text-off-white pt-12 pb-8 px-4 md:px-20">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8 text-left">
          <div>
            <h3 className="font-bold text-white mb-4">Community</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-white transition-colors">Our Mission</Link></li>
              <li><Link to="/#leadership" className="hover:text-white transition-colors">Leadership</Link></li>
              <li><Link to="/magazine/contribute" className="hover:text-white transition-colors">Contribute</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-white mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link to="/magazine" className="hover:text-white transition-colors">The Quantum Leaf</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Learning Materials</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-white mb-4">Get In Touch</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Join Discord</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-white mb-4">University</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Dhanamanjuri University</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Physics Department</a></li>
            </ul>
          </div>
        </div>
        <hr className="border-sage-green my-8" />
        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-seafoam-green mb-4 md:mb-0">Copyright © {new Date().getFullYear()} Physics Point.</p>
          <img src={logo} alt="Physics Point" className="h-12 mb-4 md:mb-0" />
          <div className="flex items-center space-x-4">{/* Social Icons */}</div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;