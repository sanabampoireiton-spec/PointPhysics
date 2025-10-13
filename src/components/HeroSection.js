import React from 'react';
import Navbar from './Navbar';
import '../styles/HeroSection.css'; // We'll create this CSS file

const HeroSection = () => {
    return (
        <section className="hero-section" id="home">
            <Navbar />
            <div className="hero-content">
                <h1>Explore the Universe of Physics</h1>
                <p>An interactive forum for students, enthusiasts, and professionals.</p>
                <div className="hero-buttons">
                    <button className="order-now-button">Join the Discussion</button>
                    <a href="#story" className="watch-story-link">
                        <span>▶</span> Watch Our Introduction
                    </a>
                </div>
            </div>
            {/* Optional: Add a scroll indicator as seen in the original design */}
            <div className="scroll-indicator">
                <span>&#x2193;</span> Scroll to explore
            </div>
        </section>
    );
};

export default HeroSection;