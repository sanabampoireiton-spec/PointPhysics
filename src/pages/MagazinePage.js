import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MagazinePage = () => {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/magazine')
      .then(response => response.json())
      .then(data => setIssues(data))
      .catch(error => console.error("Error fetching magazine issues:", error));
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-mint-cream text-charcoal font-sans">
      <Navbar />
      <main className="flex-grow container mx-auto px-6 py-24">
        <div className="text-center mb-16">
          {/* --- UPDATED: Added Atom Symbol Emoji to the title --- */}
          <h1 className="text-5xl font-bold">⚛️ The Quantum Leaf</h1> 
          <p className="text-lg text-sage-green mt-2">Archive of all published issues.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {issues.map((issue) => (
            <div key={issue.id} className="bg-white p-6 rounded-lg shadow-lg flex flex-col">
              <h2 className="text-2xl font-bold mb-2">{issue.title}</h2>
              <p className="text-sm text-sage-green mb-4">By {issue.author} | {issue.date}</p>
              <p className="text-gray-600 flex-grow">{issue.summary}</p>
              <Link
                to={`/magazine/issue/${issue.id}`}
                className="mt-6 bg-sage-green text-white font-bold text-center py-2 px-4 rounded-lg hover:bg-charcoal transition-colors"
              >
                Read More
              </Link>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MagazinePage;