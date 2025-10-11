// src/App.js
import React from "react";
import "./index.css";
import logo from "./logo.png";

// Import the new MagazineSection component
import MagazineSection from "./components/MagazineSection";

const Navbar = () => (
  <nav className="absolute top-0 left-0 w-full p-4 z-10">
    <div className="container mx-auto flex justify-end text-lavender">
      <div className="hidden md:flex space-x-6">
        <a href="#forum" className="hover:text-white transition-colors">Forum</a>
        <a href="#resources" className="hover:text-white transition-colors">Resources</a>
        <a href="#about" className="hover:text-white transition-colors">About</a>
      </div>
    </div>
  </nav>
);

function App() {
  return (
    <div className="min-h-screen bg-space-cadet text-gray-200 font-sans">
      <Navbar />

      {/* Hero Section (No changes here) */}
      <header id="home" className="text-center min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-space-cadet to-dark-purple p-4">
        <img src={logo} alt="Physics Point Logo" className="h-24 md:h-32 mb-8 animate-float" />
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">Welcome to Physics Point</h1>
        <p className="text-lg md:text-2xl text-mauve">Explore, Discuss, and Discover the Universe of Physics</p>
      </header>

      {/* Features Section (No changes here) */}
      <section id="resources" className="py-20 px-4 md:px-20 grid md:grid-cols-3 gap-8 bg-dark-purple">
        <div className="bg-purple-base p-6 rounded-lg shadow-lg hover:shadow-amethyst/30 hover:-translate-y-2 transition-all">
          <h2 className="text-xl font-bold mb-2 text-lavender">Interactive Forum</h2>
          <p>Ask questions, share solutions, and collaborate with physics enthusiasts.</p>
        </div>
        <div className="bg-purple-base p-6 rounded-lg shadow-lg hover:shadow-amethyst/30 hover:-translate-y-2 transition-all">
          <h2 className="text-xl font-bold mb-2 text-lavender">Latest Discoveries</h2>
          <p>Stay updated with the latest research, articles, and breakthroughs in physics.</p>
        </div>
        <div className="bg-purple-base p-6 rounded-lg shadow-lg hover:shadow-amethyst/30 hover:-translate-y-2 transition-all">
          <h2 className="text-xl font-bold mb-2 text-lavender">Learning Resources</h2>
          <p>Access tutorials, notes, and problem-solving guides curated for learners.</p>
        </div>
      </section>

      {/* INSERT THE NEW MAGAZINE SECTION HERE */}
      <MagazineSection />

      {/* Community Section (No changes here) */}
      <section id="forum" className="py-20 px-4 md:px-20 bg-space-cadet text-center">
        <h2 className="text-3xl font-bold mb-6 text-white">Join Our Community</h2>
        <p className="mb-6 text-mauve">Connect with students, researchers, and hobbyists passionate about physics.</p>
        <button className="bg-medium-purple text-white font-bold px-8 py-3 rounded-lg hover:bg-purple-light transition-colors">
          Get Started
        </button>
      </section>

      {/* Footer (No changes here) */}
      <footer id="about" className="bg-dark-purple text-lavender py-6 text-center">
        &copy; {new Date().getFullYear()} Physics Point. All rights reserved.
      </footer>
    </div>
  );
}

export default App;