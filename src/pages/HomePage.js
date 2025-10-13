import React from "react";
import Navbar from "../components/Navbar";
import MagazineSection from "../components/MagazineSection";
import logo from "../logo.png";
import ScrollAnimationWrapper from "../components/ScrollAnimationWrapper";
import Footer from "../components/Footer";

import convenorImage from "../assets/convenor.jpg";
import chairpersonImage from "../assets/chairperson.jpg";
import chiefPatronImage from "../assets/chief-patron.jpg";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-mint-cream text-charcoal font-sans">
      <Navbar />

      {/* --- UPDATED HERO SECTION --- */}
      <header id="home" className="text-center min-h-screen flex flex-col justify-center items-center p-4">
        <img
          src={logo}
          alt="Physics Point Logo"
          // Increased size and ensured no visible border.
          // The logo's background should be transparent for true blending.
          className="h-40 md:h-64 mb-8 animate-float object-contain" 
        />
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Welcome to Physics Point
        </h1>
        <p className="text-lg md:text-2xl text-sage-green">
          Explore, Discuss, and Discover the Universe of Physics
        </p>
      </header>
      {/* --- END UPDATED HERO SECTION --- */}

      {/* Features Section */}
      <section id="resources" className="py-20 px-4 md:px-20 grid md:grid-cols-3 gap-8 bg-off-white">
        <ScrollAnimationWrapper>
          <div className="bg-white p-6 rounded-lg shadow-lg h-full">
            <h2 className="text-xl font-bold mb-2">Interactive Forum</h2>
            <p>Ask questions, share solutions, and collaborate with physics enthusiasts.</p>
          </div>
        </ScrollAnimationWrapper>
        <ScrollAnimationWrapper delay={200}>
          <div className="bg-white p-6 rounded-lg shadow-lg h-full">
            <h2 className="text-xl font-bold mb-2">Latest Discoveries</h2>
            <p>Stay updated with the latest research, articles, and breakthroughs in physics.</p>
          </div>
        </ScrollAnimationWrapper>
        <ScrollAnimationWrapper delay={400}>
          <div className="bg-white p-6 rounded-lg shadow-lg h-full">
            <h2 className="text-xl font-bold mb-2">Learning Resources</h2>
            <p>Access tutorials, notes, and problem-solving guides curated for learners.</p>
          </div>
        </ScrollAnimationWrapper>
      </section>

      <ScrollAnimationWrapper>
        <MagazineSection />
      </ScrollAnimationWrapper>

      {/* Leadership Section */}
      <section id="leadership" className="py-20 px-4 md:px-20 bg-mint-cream">
        <h2 className="text-4xl font-bold text-center mb-12">Our Leadership</h2>
        <div className="grid md:grid-cols-3 gap-10">
          <ScrollAnimationWrapper>
            <div className="bg-white rounded-lg shadow-xl overflow-hidden flex flex-col h-full">
              <img src={convenorImage} alt="Convenor" className="w-full h-64 object-cover" />
              <div className="p-6 flex-grow">
                <h3 className="text-2xl font-bold text-sage-green mb-2">The Convenor</h3>
                <p className="text-gray-600 mb-4">Dr. Elara Vance, PhD</p>
                <p>Dr. Vance is a distinguished astrophysicist and founder of Physics Point...</p>
              </div>
            </div>
          </ScrollAnimationWrapper>
          <ScrollAnimationWrapper delay={200}>
            <div className="bg-white rounded-lg shadow-xl overflow-hidden flex flex-col h-full">
              <img src={chairpersonImage} alt="Chairperson" className="w-full h-64 object-cover" />
              <div className="p-6 flex-grow">
                <h3 className="text-2xl font-bold text-sage-green mb-2">The Chairperson</h3>
                <p className="text-gray-600 mb-4">Professor Rhys Kaelen</p>
                <p>Professor Kaelen is an esteemed theoretical physicist specializing in string theory...</p>
              </div>
            </div>
          </ScrollAnimationWrapper>
          <ScrollAnimationWrapper delay={400}>
            <div className="bg-white rounded-lg shadow-xl overflow-hidden flex flex-col h-full">
              <img src={chiefPatronImage} alt="Chief Patron" className="w-full h-64 object-cover" />
              <div className="p-6 flex-grow">
                <h3 className="text-2xl font-bold text-sage-green mb-2">The Chief Patron</h3>
                <p className="text-gray-600 mb-4">Dr. Anya Sharma</p>
                <p>Dr. Sharma, a Nobel laureate in particle physics, serves as our Chief Patron...</p>
              </div>
            </div>
          </ScrollAnimationWrapper>
        </div>
      </section>

      <section id="forum" className="py-20 px-4 md:px-20 bg-off-white text-center">
        <h2 className="text-3xl font-bold mb-6">Join Our Community</h2>
        <p className="mb-6 text-charcoal">Connect with students, researchers, and hobbyists passionate about physics.</p>
        <button className="bg-sage-green text-white font-bold px-8 py-3 rounded-lg hover:bg-charcoal transition-colors">Get Started</button>
      </section>

      <ScrollAnimationWrapper>
        <Footer />
      </ScrollAnimationWrapper>
    </div>
  );
};

export default HomePage;