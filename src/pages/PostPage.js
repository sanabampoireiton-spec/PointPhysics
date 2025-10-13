import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const PostPage = () => {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [authorName, setAuthorName] = useState('');

  const fetchPost = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/posts/${postId}`); // Changed URL
      if (!res.ok) throw new Error('Post not found');
      const data = await res.json();
      setPost(data);
    } catch (error) {
      console.error('Error fetching post:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
  }, [postId]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:5000/api/posts/comment/${postId}`, { // Changed URL
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: commentText, authorName }),
      });
      if (!res.ok) throw new Error('Failed to submit comment');
      
      setCommentText('');
      setAuthorName('');
      fetchPost();
      
    } catch (error) {
      console.error('Error submitting comment:', error);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-off-white flex justify-center items-center"><h1 className="text-3xl text-charcoal">Loading Post...</h1></div>;
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-off-white text-center">
        <Navbar />
        <h1 className="text-4xl text-charcoal mt-20">Post not found!</h1>
        <Link to="/forum" className="text-sage-green mt-4 inline-block">Back to Forum</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-off-white text-charcoal font-sans">
      <Navbar />
      <main className="flex-grow container mx-auto px-6 py-12 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">{post.title}</h1>
          <p className="text-sage-green mt-4">By {post.authorName} | Published on {new Date(post.date).toLocaleDateString()}</p>
        </div>
        <hr className="border-seafoam-green my-8" />
        <div className="prose prose-lg max-w-none text-gray-700"><p>{post.content}</p></div>
        <hr className="border-seafoam-green my-12" />
        
        <div className="mt-10">
          <h2 className="text-3xl font-bold mb-6">Comments ({post.comments.length})</h2>
          
          <form onSubmit={handleCommentSubmit} className="mb-8 space-y-4">
            <div>
              <label htmlFor="authorNameComment" className="block text-sm font-bold text-sage-green">Your Name (Optional)</label>
              <input 
                id="authorNameComment"
                type="text"
                placeholder="Anonymous"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full p-3 bg-white border border-seafoam-green rounded-md focus:outline-none focus:ring-2 focus:ring-sage-green"
              />
            </div>
            <div>
              <label htmlFor="commentText" className="block text-sm font-bold text-sage-green">Leave a Comment</label>
              <textarea
                id="commentText"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write your comment here..."
                required
                rows="4"
                className="w-full p-3 bg-white border border-seafoam-green rounded-md focus:outline-none focus:ring-2 focus:ring-sage-green"
              ></textarea>
            </div>
            <button type="submit" className="mt-2 bg-sage-green text-white font-bold py-2 px-6 rounded-md hover:bg-charcoal transition-colors">Submit Comment</button>
          </form>

          <div className="space-y-6">
            {post.comments.map(comment => (
              <div key={comment._id} className="bg-white p-4 rounded-lg shadow">
                <p className="text-gray-800">{comment.text}</p>
                <p className="text-sm text-gray-500 mt-2">— {comment.authorName} on {new Date(comment.date).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PostPage;