import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
// 1. Import your new local image
import forumHeaderImage from '../assets/forum-header.jpg';

const ForumPage = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // Use your live Render URL here for production
        const res = await fetch('https://physics-point-backend.onrender.com/api/posts');
        const data = await res.json();
        setPosts(data);
      } catch (error) {
        console.error('Error fetching posts:', error);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-space-black text-light-gray font-sans">
      <Navbar />

      <header 
        className="relative py-24 bg-cover bg-center" 
        // 2. Use the imported image as the background
        style={{ backgroundImage: `url(${forumHeaderImage})` }}
      >
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="relative container mx-auto text-center px-6">
          <h1 className="text-5xl font-bold text-white">The Forum</h1>
          <p className="text-lg text-electric-cyan mt-2">Where curiosity meets collaboration.</p>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-6 py-12">
        <div className="flex justify-end items-center mb-8">
          <Link to="/create-post" className="bg-electric-cyan text-space-black font-bold px-6 py-2 rounded-md hover:opacity-80 transition-opacity">
            + Create New Post
          </Link>
        </div>
        
        <div className="space-y-4">
          {posts.length > 0 ? (
            posts.map(post => (
              <Link to={`/forum/post/${post._id}`} key={post._id} className="block bg-deep-blue p-6 rounded-lg shadow-md hover:shadow-electric-cyan/20 hover:shadow-lg transition-shadow">
                <h2 className="text-2xl font-bold text-white hover:text-electric-cyan transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-light-gray mt-1">
                  Posted by {post.authorName} on {new Date(post.date).toLocaleDateString()}
                </p>
              </Link>
            ))
          ) : (
            <div className="bg-deep-blue p-8 rounded-lg shadow-md text-center">
              <h3 className="text-2xl font-bold text-white">No posts yet.</h3>
              <p className="text-light-gray mt-2">Be the first to start a discussion!</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ForumPage;