import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ForumPage = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/posts'); // Changed URL
        const data = await res.json();
        setPosts(data);
      } catch (error) {
        console.error('Error fetching posts:', error);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-off-white text-charcoal font-sans">
      <Navbar />
      <main className="flex-grow container mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Forum</h1>
          <Link to="/create-post" className="bg-sage-green text-white font-bold px-6 py-2 rounded-md hover:bg-charcoal transition-colors">
            Create New Post
          </Link>
        </div>
        
        <div className="space-y-4">
          {posts.length > 0 ? (
            posts.map(post => (
              <Link to={`/forum/post/${post._id}`} key={post._id} className="block bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <h2 className="text-2xl font-bold text-charcoal hover:text-sage-green transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Posted by {post.authorName} on {new Date(post.date).toLocaleDateString()}
                </p>
              </Link>
            ))
          ) : (
            <p>No posts yet. Be the first to create one!</p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ForumPage;