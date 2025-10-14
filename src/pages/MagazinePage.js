import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import quantumLeafLogo from '../assets/quantum-leaf-logo.png';

const MagazinePage = () => {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://physics-point-backend.onrender.com/api/magazine')
      .then(response => response.json())
      .then(data => {
        setIssues(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching magazine issues:", error);
        setLoading(false);
      });
  }, []);

  // Separate the latest issue from the rest
  const featuredIssue = issues[0];
  const otherIssues = issues.slice(1);

  return (
    <div className="flex flex-col min-h-screen bg-mint-cream text-charcoal font-sans">
      <Navbar />
      <main className="flex-grow container mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold flex items-center justify-center space-x-4">
            <img src={quantumLeafLogo} alt="The Quantum Leaf Logo" className="h-16 w-16 md:h-20 md:w-20 object-contain" />
            <span>The Quantum Leaf</span>
          </h1>
          <p className="text-lg text-sage-green mt-2">Archive of all published issues.</p>
        </div>

        {loading && <p className="text-center">Loading issues...</p>}

        {/* --- NEW FEATURED ARTICLE SECTION --- */}
        {featuredIssue && (
          <div className="bg-white p-8 rounded-lg shadow-xl mb-16">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-sm font-bold uppercase text-sage-green">Latest Issue</span>
                <h2 className="text-4xl font-bold my-2">{featuredIssue.title}</h2>
                <p className="text-md text-gray-600 mb-4">By {featuredIssue.author} | {featuredIssue.date}</p>
                <p className="text-gray-700 mb-6">{featuredIssue.summary}</p>
                <Link
                  to={`/magazine/issue/${featuredIssue.id}`}
                  className="bg-sage-green text-white font-bold text-center py-3 px-6 rounded-lg hover:bg-charcoal transition-colors"
                >
                  Read The Full Article
                </Link>
              </div>
              <div className="hidden md:block">
                 <img src="https://source.unsplash.com/random/800x600/?abstract,science" alt="Abstract science" className="rounded-lg shadow-md object-cover"/>
              </div>
            </div>
          </div>
        )}
        
        {/* --- ARCHIVE OF OTHER ISSUES --- */}
        {otherIssues.length > 0 && (
          <div>
            <h3 className="text-3xl font-bold mb-8">Previous Issues</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherIssues.map((issue) => (
                <div key={issue.id} className="bg-white p-6 rounded-lg shadow-lg flex flex-col">
                  <h2 className="text-2xl font-bold mb-2">{issue.title}</h2>
                  <p className="text-sm text-sage-green mb-4">By {issue.author} | {issue.date}</p>
                  <p className="text-gray-600 flex-grow">{issue.summary}</p>
                  <Link
                    to={`/magazine/issue/${issue.id}`}
                    className="mt-6 bg-charcoal text-white font-bold text-center py-2 px-4 rounded-lg hover:bg-sage-green transition-colors"
                  >
                    Read More
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default MagazinePage;