import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ArticlePage = () => {
  // --- All the component's logic is inside this function ---

  const { issueId } = useParams();
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/api/magazine/${issueId}`)
      .then(response => response.json())
      .then(data => {
        setIssue(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching article:", error);
        setLoading(false);
      });
  }, [issueId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-off-white flex justify-center items-center">
        <h1 className="text-3xl text-charcoal">Loading Article...</h1>
      </div>
    );
  }

  if (!issue || issue.message) {
    return (
      <div className="min-h-screen bg-off-white text-center p-10">
        <Navbar />
        <h1 className="text-4xl text-charcoal mt-20">Article not found!</h1>
        <Link to="/magazine" className="text-sage-green mt-4 inline-block">Back to Archive</Link>
      </div>
    );
  }

  // This `return` statement is now correctly inside the function
  return (
    <div className="flex flex-col min-h-screen bg-off-white text-charcoal font-sans">
      <Navbar />
      <main className="flex-grow container mx-auto px-6 py-24 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">{issue.title}</h1>
          <p className="text-sage-green mt-4">By {issue.author} | Published on {issue.date}</p>
        </div>
        <hr className="border-seafoam-green my-8" />
        <article className="prose prose-lg max-w-none text-gray-700">
          <p>{issue.content}</p>
        </article>
        <hr className="border-seafoam-green my-8" />
        <div className="text-center mt-12">
          <Link to="/magazine" className="bg-sage-green text-white font-bold py-3 px-6 rounded-lg hover:bg-charcoal transition-colors">
            ← Back to All Issues
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}; // --- The function ends here ---

export default ArticlePage;