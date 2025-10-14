import React from 'react';
import logo from '../logo.png';
import dmuLogo from '../assets/dmu-logo.png';
import muLogo from '../assets/mu-logo.png';
import quantumLeafLogo from '../assets/quantum-leaf-logo.png';

const FooterLink = ({ to, children }) => (
    <a href={to} className="text-light-gray hover:text-electric-cyan transition-colors duration-300">
        {children}
    </a>
);

const Footer = () => {
    return (
        <footer className="bg-space-black text-white border-t border-deep-blue">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Column 1: Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="mb-4">
                            <span className="text-2xl font-bold">Physics Point</span>
                        </div>
                        <p className="text-light-gray">A collaborative forum for the students and faculty of Dhanamanjuri University's Physics department.</p>
                    </div>
                    {/* Column 2: Community */}
                    <div>
                        <h3 className="font-bold text-lg text-electric-cyan uppercase tracking-wider mb-4">Community</h3>
                        <div className="flex flex-col space-y-3">
                            <FooterLink to="/forum">Forum Home</FooterLink>
                            <FooterLink to="/create-post">Create a Post</FooterLink>
                        </div>
                    </div>
                    {/* Column 3: Resources */}
                    <div>
                        <h3 className="font-bold text-lg text-electric-cyan uppercase tracking-wider mb-4">Resources</h3>
                        <div className="flex flex-col space-y-3">
                            <FooterLink to="/magazine">The Quantum Leaf</FooterLink>
                            <FooterLink to="/#leadership">Our Leadership</FooterLink>
                        </div>
                    </div>
                    {/* Column 4: University */}
                    <div>
                        <h3 className="font-bold text-lg text-electric-cyan uppercase tracking-wider mb-4">University</h3>
                        <div className="flex flex-col space-y-3">
                            <a href="https://dmu.ac.in/" target="_blank" rel="noopener noreferrer" className="text-light-gray hover:text-electric-cyan transition-colors duration-300">
                                D.M. University
                            </a>
                            {/* --- UPDATED: Added Manipur University Link --- */}
                            <a href="https://www.manipuruniv.ac.in/" target="_blank" rel="noopener noreferrer" className="text-light-gray hover:text-electric-cyan transition-colors duration-300">
                                Manipur University
                            </a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-b border-deep-blue py-10 my-12 flex justify-around items-center">
                    <img src={dmuLogo} alt="Dhanamanjuri University Logo" className="h-12 md:h-16 w-auto opacity-80" />
                    <img src={quantumLeafLogo} alt="The Quantum Leaf Logo" className="h-12 md:h-16 w-auto opacity-80" />
                    <img src={logo} alt="Physics Point Logo" className="h-20 md:h-24 w-auto" />
                    <img src={muLogo} alt="Manipur University Logo" className="h-12 md:h-16 w-auto opacity-80" />
                </div>
                <div className="text-center text-light-gray text-sm">
                    <p>&copy; {new Date().getFullYear()} Physics Point. A Project by Poireiton, M.Sc. Physics.</p>
                </div>
            </div>
        </footer>
    );
};
export default Footer;