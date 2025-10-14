import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollAnimationWrapper from "../components/ScrollAnimationWrapper";
import logo from "../logo.png";
import physicsForumLogo from "../assets/physics-forum-logo.png";

// Import leadership images
import convenorImage from "../assets/convenor.jpg";
import chairpersonImage from "../assets/chairperson.jpg";
import chiefPatronImage from "../assets/chief-patron.jpg";

const HomePage = () => {
    return (
        <div className="bg-space-black text-light-gray font-sans">
            <Navbar />

            <header id="home" className="relative h-screen flex flex-col justify-center items-center text-center text-white p-4 overflow-hidden">
                <video autoPlay loop muted className="absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2 object-cover z-0">
                    <source src="/hero-video.mp4" type="video/mp4" />
                </video>
                <div className="absolute top-0 left-0 w-full h-full bg-black/60 z-10"></div>
                <div className="relative z-20">
                    <ScrollAnimationWrapper delay={100}>
                        <img src={physicsForumLogo} alt="Physics Forum Logo" className="w-32 h-32 md:w-48 md:h-48 mx-auto mb-8 animate-pulse-subtle -translate-y-28" />
                    </ScrollAnimationWrapper>

                    <ScrollAnimationWrapper>
                        <h1 className="text-5xl md:text-8xl font-bold mb-4 leading-tight text-white flex justify-center items-center font-futuristic">
                            Khurumjari
                            <img src="/khurumjari-gif.gif" alt="Khurumjari animation" className="h-24 w-20 md:h-28 md:w-24 ml-4" />
                        </h1>
                    </ScrollAnimationWrapper>
                    <ScrollAnimationWrapper delay={200}>
                        <p className="text-lg md:text-2xl text-electric-cyan mb-8 max-w-3xl mx-auto">
                            A Forum of Minds — Students, Teachers, and the Endless Quest for Understanding.
                        </p>
                    </ScrollAnimationWrapper>
                    <ScrollAnimationWrapper delay={400}>
                        <Link to="/forum" className="bg-electric-cyan text-space-black font-bold px-8 py-4 rounded-md hover:opacity-80 transition-all text-lg">
                            Explore the Forum
                        </Link>
                    </ScrollAnimationWrapper>
                </div>
            </header>

            <section id="leadership" className="py-20 px-4 md:px-20 bg-space-black">
                <h2 className="text-4xl font-bold text-center text-white mb-12">Our Guiding Field</h2>
                <div className="container mx-auto grid md:grid-cols-3 gap-12 text-center">
                    {/* Convenor */}
                    <ScrollAnimationWrapper>
                        <div className="flex flex-col items-center">
                            <img src={convenorImage} alt="Convenor" className="w-40 h-40 object-cover rounded-full shadow-lg border-4 border-electric-cyan mb-4" />
                            <h3 className="text-2xl font-bold text-electric-cyan">The Convenor</h3>
                            <p className="font-semibold text-white mt-1">Dr. Elara Vance, PhD</p>
                            <p className="text-light-gray mt-2 max-w-xs">
                                Founder of Physics Point and a distinguished astrophysicist passionate about making complex physics accessible to all.
                            </p>
                        </div>
                    </ScrollAnimationWrapper>
                    {/* Chairperson */}
                    <ScrollAnimationWrapper delay={200}>
                        <div className="flex flex-col items-center">
                            <img src={chairpersonImage} alt="Chairperson" className="w-40 h-40 object-cover rounded-full shadow-lg border-4 border-electric-cyan mb-4" />
                            <h3 className="text-2xl font-bold text-electric-cyan">The Chairperson</h3>
                            <p className="font-semibold text-white mt-1">Professor Rhys Kaelen</p>
                            <p className="text-light-gray mt-2 max-w-xs">
                                Guides our strategic direction, ensuring our content remains cutting-edge and academically rigorous.
                            </p>
                        </div>
                    </ScrollAnimationWrapper>
                    {/* Chief Patron */}
                    <ScrollAnimationWrapper delay={400}>
                        <div className="flex flex-col items-center">
                            <img src={chiefPatronImage} alt="Chief Patron" className="w-40 h-40 object-cover rounded-full shadow-lg border-4 border-electric-cyan mb-4" />
                            <h3 className="text-2xl font-bold text-electric-cyan">The Chief Patron</h3>
                            <p className="font-semibold text-white mt-1">Dr. Anya Sharma</p>
                            <p className="text-light-gray mt-2 max-w-xs">
                                A Nobel laureate in particle physics who lends her invaluable expertise and support, inspiring the next generation.
                            </p>
                        </div>
                    </ScrollAnimationWrapper>
                </div>
            </section>
            
            <Footer />
        </div>
    );
};

export default HomePage;