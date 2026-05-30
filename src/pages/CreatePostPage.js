import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { AuthContext } from '../context/AuthContext';

const API = 'https://physics-point-backend.onrender.com';
const CATEGORIES = ['General Physics', 'Quantum Mechanics', 'Astrophysics', 'Relativity', 'Particle Physics'];

const CreatePostPage = () => {
  const { token } = useContext(AuthContext);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch(`${API}/api/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token,
        },
        body: JSON.stringify({ title, content, category }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.msg || 'Failed to create post');
      }
      navigate('/forum');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-space-black text-light-gray font-sans">
      <Navbar />
      <main className="flex-grow container mx-auto flex justify-center items-start py-12 px-4">
        <div className="w-full max-w-2xl p-8 space-y-6 bg-deep-blue rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold text-center text-white">Create a New Post</h1>
          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label htmlFor="category" className="block text-sm font-bold text-electric-cyan mb-1">
                Category
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2 bg-space-black border border-deep-blue rounded-md focus:outline-none focus:ring-2 focus:ring-electric-cyan text-light-gray"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="title" className="block text-sm font-bold text-electric-cyan mb-1">
                Title
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-4 py-2 bg-space-black border border-deep-blue rounded-md focus:outline-none focus:ring-2 focus:ring-electric-cyan text-light-gray"
              />
            </div>
            <div>
              <label htmlFor="content" className="block text-sm font-bold text-electric-cyan mb-1">
                Content
              </label>
              <textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                rows="10"
                className="w-full px-4 py-2 bg-space-black border border-deep-blue rounded-md focus:outline-none focus:ring-2 focus:ring-electric-cyan text-light-gray resize-y"
              />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="w-full px-4 py-3 font-bold text-space-black bg-electric-cyan rounded-md hover:opacity-80 disabled:opacity-50 transition-opacity"
            >
              {submitting ? 'Submitting...' : 'Submit Post'}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CreatePostPage;
