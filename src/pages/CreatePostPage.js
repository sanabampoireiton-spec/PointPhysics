import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CreatePostPage = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    try {
      const res = await fetch('http://localhost:5000/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token, // Send the token for authentication
        },
        body: JSON.stringify({ title, content }),
      });
      
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.msg || 'Failed to create post');
      }
      
      navigate('/forum'); // Redirect to forum on success
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-off-white text-charcoal">
      <Navbar />
      <main className="flex-grow container mx-auto flex justify-center items-center py-12">
        <div className="w-full max-w-2xl p-8 space-y-6 bg-mint-cream rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold text-center">Create a New Post</h1>
          <form onSubmit={onSubmit} className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-sm font-bold text-sage-green">Title</label>
              <input 
                id="title" 
                type="text" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                required 
                className="w-full px-4 py-2 mt-2 bg-white border border-seafoam-green rounded-md focus:outline-none focus:ring-2 focus:ring-sage-green" 
              />
            </div>
            <div>
              <label htmlFor="content" className="block text-sm font-bold text-sage-green">Content</label>
              <textarea 
                id="content" 
                value={content} 
                onChange={(e) => setContent(e.target.value)} 
                required 
                rows="8"
                className="w-full px-4 py-2 mt-2 bg-white border border-seafoam-green rounded-md focus:outline-none focus:ring-2 focus:ring-sage-green"
              ></textarea>
            </div>
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <div>
              <button type="submit" className="w-full px-4 py-3 font-bold text-white bg-sage-green rounded-md hover:bg-charcoal focus:outline-none">
                Submit Post
              </button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CreatePostPage;