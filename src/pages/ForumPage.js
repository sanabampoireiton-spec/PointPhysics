import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import forumHeaderImage from '../assets/forum-header.jpg';

const API = 'https://physics-point-backend.onrender.com';
const CATEGORIES = ['All', 'General Physics', 'Quantum Mechanics', 'Astrophysics', 'Relativity', 'Particle Physics'];

const SkeletonPost = () => (
  <div className="bg-deep-blue p-6 rounded-lg animate-pulse">
    <div className="h-6 bg-space-black rounded w-2/3 mb-3" />
    <div className="h-4 bg-space-black rounded w-1/3" />
  </div>
);

const ForumPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit: 15 });
      if (search) params.set('search', search);
      if (category !== 'All') params.set('category', category);

      const res = await fetch(`${API}/api/posts?${params}`);
      const data = await res.json();
      setPosts(data.posts || []);
      setTotalPages(data.pages || 1);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  }, [page, search, category]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // Reset to page 1 when filter/search changes
  const handleSearch = (e) => { setSearch(e.target.value); setPage(1); };
  const handleCategory = (cat) => { setCategory(cat); setPage(1); };

  return (
    <div className="flex flex-col min-h-screen bg-space-black text-light-gray font-sans">
      <Navbar />

      <header
        className="relative py-24 bg-cover bg-center"
        style={{ backgroundImage: `url(${forumHeaderImage})` }}
      >
        <div className="absolute inset-0 bg-black opacity-60" />
        <div className="relative container mx-auto text-center px-6">
          <h1 className="text-5xl font-bold text-white">The Forum</h1>
          <p className="text-lg text-electric-cyan mt-2">Where curiosity meets collaboration.</p>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-6 py-12">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            type="text"
            placeholder="Search posts or authors..."
            value={search}
            onChange={handleSearch}
            className="flex-grow px-4 py-2 bg-deep-blue border border-deep-blue rounded-md focus:outline-none focus:ring-2 focus:ring-electric-cyan text-light-gray"
          />
          <Link
            to="/create-post"
            className="bg-electric-cyan text-space-black font-bold px-6 py-2 rounded-md hover:opacity-80 transition-opacity whitespace-nowrap text-center"
          >
            + New Post
          </Link>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategory(cat)}
              className={`px-4 py-1 rounded-full text-sm font-medium border transition-colors ${
                category === cat
                  ? 'bg-electric-cyan text-space-black border-electric-cyan'
                  : 'border-deep-blue text-light-gray hover:border-electric-cyan hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Post list */}
        <div className="space-y-4">
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => <SkeletonPost key={i} />)
          ) : posts.length > 0 ? (
            posts.map((post) => (
              <Link
                to={`/forum/post/${post._id}`}
                key={post._id}
                className="block bg-deep-blue p-6 rounded-lg shadow-md hover:shadow-electric-cyan/20 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h2 className="text-xl font-bold text-white hover:text-electric-cyan transition-colors truncate">
                      {post.title}
                    </h2>
                    <p className="text-sm text-light-gray mt-1">
                      Posted by{' '}
                      <span
                        className="text-electric-cyan hover:underline"
                        onClick={(e) => { e.preventDefault(); window.location.href = `/forum/user/${post.user}`; }}
                      >
                        {post.authorName}
                      </span>{' '}
                      · {new Date(post.date).toLocaleDateString()}
                    </p>
                    <p className="text-light-gray mt-2 text-sm line-clamp-2">
                      {post.content}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    {post.category && (
                      <span className="text-xs px-2 py-1 rounded-full border border-electric-cyan/40 text-electric-cyan whitespace-nowrap">
                        {post.category}
                      </span>
                    )}
                    <span className="text-xs text-light-gray">
                      {post.comments?.length || 0} comment{post.comments?.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="bg-deep-blue p-8 rounded-lg text-center">
              <h3 className="text-2xl font-bold text-white">No posts found.</h3>
              <p className="text-light-gray mt-2">Try a different search or category.</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-5 py-2 rounded-md border border-deep-blue text-light-gray hover:border-electric-cyan disabled:opacity-40 transition-colors"
            >
              ← Prev
            </button>
            <span className="text-light-gray">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-5 py-2 rounded-md border border-deep-blue text-light-gray hover:border-electric-cyan disabled:opacity-40 transition-colors"
            >
              Next →
            </button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ForumPage;
