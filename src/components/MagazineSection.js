import React from 'react';

// You can create a placeholder image for your magazine cover
import magazineCover from '../assets/quantum-leaf-cover.jpg'; // Example path

const MagazineSection = () => {
  return (
    <section id="magazine" className="bg-space-cadet py-20 px-4 md:px-20">
      <div className="container mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold text-white">
          From Our Publication: <span className="text-mauve">The Quantum Leaf</span>
        </h2>
        <p className="text-lg text-amethyst mt-2">Published every 15 days, co-authored by a student and a teacher.</p>
      </div>

      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center bg-dark-purple p-8 rounded-lg shadow-2xl">
        {/* Latest Issue Showcase */}
        <div className="text-left">
          <img 
            src={magazineCover} 
            alt="Cover of The Quantum Leaf's latest issue" 
            className="rounded-lg mb-6 w-full h-64 object-cover object-center shadow-lg"
          />
          <h3 className="text-2xl font-bold text-lavender mb-2">Unraveling Neutrino Oscillations</h3>
          <p className="text-sm text-amethyst mb-4">By Poireiton (MSc Student) & Dr. Jane Doe (Professor)</p>
          <p className="text-gray-300 mb-6">
            This issue delves into the mysterious nature of neutrinos and how their ability to change 'flavors' challenges the Standard Model...
          </p>
          <button className="bg-medium-purple text-white font-bold py-3 px-6 rounded-lg hover:bg-purple-light transition-colors">
            Read The Full Issue
          </button>
        </div>

        {/* Call to Action for Authors */}
        <div className="bg-purple-base p-8 rounded-lg text-center h-full flex flex-col justify-center">
          <h3 className="text-3xl font-bold text-white mb-4">Share Your Knowledge</h3>
          <p className="text-mauve mb-6 text-lg">
            Are you a student or teacher at Dhanamanjuri University with a passion for physics? We invite you to co-author an article for our next issue.
          </p>
          <button className="bg-amethyst text-dark-purple font-bold py-3 px-6 rounded-lg hover:bg-lavender transition-colors">
            Become an Author
          </button>
        </div>
      </div>
    </section>
  );
};

export default MagazineSection;