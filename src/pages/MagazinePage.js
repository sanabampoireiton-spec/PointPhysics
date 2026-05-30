import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import quantumLeafLogo from '../assets/quantum-leaf-logo.png';
import magazineCover from '../assets/quantum-leaf-cover.jpg';

const API = 'https://physics-point-backend.onrender.com';

const MagazinePage = () => {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/api/magazine`)
      .then((r) => r.json())
      .then((data) => { setIssues(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const featuredIssue = issues[0];
  const otherIssues = issues.slice(1);

  return (
    <div className="flex flex-col min-h-screen bg-space-black text-light-gray font-sans">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 md:px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold flex items-center justify-center space-x-4 text-white">
            <img src={quantumLeafLogo} alt="The Quantum Leaf Logo" className="h-16 w-16 object-contain" />
            <span>The Quantum Leaf</span>
          </h1>
          <p className="text-lg text-electric-cyan mt-2">Archive of all published issues.</p>
        </div>

        {loading && (
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="h-32 bg-deep-blue rounded-lg animate-pulse" />
            ))}
          </div>
        )}

        {/* Featured issue */}
        {featuredIssue && (
          <div className="bg-deep-blue p-8 rounded-lg shadow-xl mb-16">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-sm font-bold uppercase text-electric-cyan">Latest Issue</span>
                <h2 className="text-3xl font-bold text-white my-2">{featuredIssue.title}</h2>
                <p className="text-sm text-light-gray mb-4">
                  By {featuredIssue.author} · {featuredIssue.date}
                </p>
                <p className="text-light-gray mb-6">{featuredIssue.summary}</p>
                <Link
                  to={`/magazine/issue/${featuredIssue.id}`}
                  className="inline-block bg-electric-cyan text-space-black font-bold py-3 px-6 rounded-lg hover:opacity-80 transition-opacity"
                >
                  Read Full Article
                </Link>
              </div>
              <div className="hidden md:block">
                <img
                  src={magazineCover}
                  alt="Quantum Leaf cover"
                  className="rounded-lg shadow-md object-cover w-full h-56"
                />
              </div>
            </div>
          </div>
        )}

        {/* Archive */}
        {otherIssues.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold text-white mb-8">Previous Issues</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherIssues.map((issue) => (
                <div key={issue.id} className="bg-deep-blue p-6 rounded-lg flex flex-col">
                  <h2 className="text-xl font-bold text-white mb-2">{issue.title}</h2>
                  <p className="text-sm text-electric-cyan mb-3">
                    By {issue.author} · {issue.date}
                  </p>
                  <p className="text-light-gray flex-grow text-sm">{issue.summary}</p>
                  <Link
                    to={`/magazine/issue/${issue.id}`}
                    className="mt-5 inline-block bg-space-black text-electric-cyan font-bold text-center py-2 px-4 rounded-lg border border-electric-cyan/40 hover:bg-electric-cyan hover:text-space-black transition-colors"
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
