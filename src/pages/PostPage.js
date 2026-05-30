import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { AuthContext } from '../context/AuthContext';

const API = 'https://physics-point-backend.onrender.com';

const PostPage = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user, token, isModerator } = useContext(AuthContext);

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchPost = async () => {
    try {
      const res = await fetch(`${API}/api/posts/${postId}`);
      if (!res.ok) throw new Error('Post not found');
      const data = await res.json();
      setPost(data);
    } catch {
      setPost(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPost(); }, [postId]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch(`${API}/api/posts/comment/${postId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token,
        },
        body: JSON.stringify({ text: commentText }),
      });
      if (!res.ok) throw new Error('Failed to post comment');
      setCommentText('');
      fetchPost();
    } catch {
      setError('Could not post comment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeletePost = async () => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await fetch(`${API}/api/posts/${postId}`, {
        method: 'DELETE',
        headers: { 'x-auth-token': token },
      });
      navigate('/forum');
    } catch {
      alert('Could not delete post.');
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;
    try {
      await fetch(`${API}/api/posts/comment/${postId}/${commentId}`, {
        method: 'DELETE',
        headers: { 'x-auth-token': token },
      });
      fetchPost();
    } catch {
      alert('Could not delete comment.');
    }
  };

  const canDeletePost =
    isAuthenticated && post && (post.user === user?._id || isModerator);

  if (loading) {
    return (
      <div className="min-h-screen bg-space-black flex justify-center items-center">
        <p className="text-electric-cyan text-xl animate-pulse">Loading post...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-space-black text-center pt-24">
        <Navbar />
        <h1 className="text-4xl text-white mt-20">Post not found</h1>
        <Link to="/forum" className="text-electric-cyan mt-4 inline-block hover:underline">
          ← Back to Forum
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-space-black text-light-gray font-sans">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 md:px-6 py-12 max-w-3xl">
        {/* Post */}
        <div className="bg-deep-blue p-8 rounded-lg shadow-lg mb-10">
          <div className="flex justify-between items-start gap-4">
            <div>
              <span className="text-xs px-2 py-1 rounded-full border border-electric-cyan/40 text-electric-cyan">
                {post.category || 'General Physics'}
              </span>
              <h1 className="text-3xl font-bold text-white mt-3">{post.title}</h1>
              <p className="text-sm text-light-gray mt-2">
                Posted by{' '}
                {post.user ? (
                  <Link to={`/forum/user/${post.user}`} className="text-electric-cyan hover:underline">
                    {post.authorName}
                  </Link>
                ) : (
                  post.authorName
                )}{' '}
                · {new Date(post.date).toLocaleDateString()}
              </p>
            </div>
            {canDeletePost && (
              <button
                onClick={handleDeletePost}
                className="shrink-0 text-xs px-3 py-1 rounded border border-red-500 text-red-400 hover:bg-red-500 hover:text-white transition-colors"
              >
                Delete post
              </button>
            )}
          </div>
          <div className="mt-6 text-light-gray leading-relaxed whitespace-pre-wrap">
            {post.content}
          </div>
        </div>

        {/* Comments header */}
        <h2 className="text-2xl font-bold text-white mb-6">
          {post.comments?.length || 0} Comment{post.comments?.length !== 1 ? 's' : ''}
        </h2>

        {/* Comment form */}
        {isAuthenticated ? (
          <form onSubmit={handleCommentSubmit} className="mb-8 space-y-3">
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              rows="4"
              required
              className="w-full px-4 py-3 bg-deep-blue border border-space-black rounded-md focus:outline-none focus:ring-2 focus:ring-electric-cyan text-light-gray resize-none"
            />
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2 bg-electric-cyan text-space-black font-bold rounded-md hover:opacity-80 disabled:opacity-50 transition-opacity"
            >
              {submitting ? 'Posting...' : 'Post Comment'}
            </button>
          </form>
        ) : (
          <p className="mb-8 text-light-gray">
            <Link to="/login" className="text-electric-cyan hover:underline">Log in</Link> to leave a comment.
          </p>
        )}

        {/* Comments list */}
        <div className="space-y-4">
          {post.comments?.map((comment) => {
            const canDeleteComment =
              isAuthenticated &&
              (comment.user === user?._id || isModerator);
            return (
              <div key={comment._id} className="bg-deep-blue p-5 rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-white text-sm">{comment.authorName}</p>
                    <p className="text-xs text-light-gray mt-0.5">
                      {new Date(comment.date).toLocaleDateString()}
                    </p>
                  </div>
                  {canDeleteComment && (
                    <button
                      onClick={() => handleDeleteComment(comment._id)}
                      className="text-xs text-red-400 hover:text-red-300"
                    >
                      Delete
                    </button>
                  )}
                </div>
                <p className="mt-3 text-light-gray leading-relaxed">{comment.text}</p>
              </div>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PostPage;
