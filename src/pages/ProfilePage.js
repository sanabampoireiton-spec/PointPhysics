import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const API = 'https://physics-point-backend.onrender.com';

const ROLE_BADGE = {
  admin: 'bg-red-500/20 text-red-400 border-red-500/40',
  moderator: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40',
  member: 'bg-electric-cyan/10 text-electric-cyan border-electric-cyan/30',
};

const ProfilePage = () => {
  const { userId } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`${API}/api/users/${userId}`);
        if (!res.ok) throw new Error('User not found');
        const data = await res.json();
        setProfile(data);
      } catch {
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [userId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-space-black flex justify-center items-center">
        <p className="text-electric-cyan text-xl animate-pulse">Loading profile...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-space-black text-center">
        <Navbar />
        <h1 className="text-4xl text-white mt-20">User not found</h1>
        <Link to="/forum" className="text-electric-cyan mt-4 inline-block hover:underline">
          ← Back to Forum
        </Link>
      </div>
    );
  }

  const { user, posts } = profile;

  return (
    <div className="flex flex-col min-h-screen bg-space-black text-light-gray font-sans">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 md:px-6 py-12 max-w-3xl">
        {/* Profile card */}
        <div className="bg-deep-blue p-8 rounded-lg shadow-lg mb-10">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white">{user.name}</h1>
              <p className="text-light-gray mt-1">
                Member since {new Date(user.date).toLocaleDateString()}
              </p>
            </div>
            {user.role && (
              <span className={`text-xs px-3 py-1 rounded-full border font-semibold uppercase ${ROLE_BADGE[user.role] || ROLE_BADGE.member}`}>
                {user.role}
              </span>
            )}
          </div>
        </div>

        {/* Posts */}
        <h2 className="text-2xl font-bold text-white mb-6">
          Posts by {user.name} ({posts.length})
        </h2>
        <div className="space-y-4">
          {posts.length > 0 ? (
            posts.map((post) => (
              <Link
                to={`/forum/post/${post._id}`}
                key={post._id}
                className="block bg-deep-blue p-6 rounded-lg hover:shadow-electric-cyan/20 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-bold text-white hover:text-electric-cyan transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-light-gray mt-1">
                  {new Date(post.date).toLocaleDateString()} · {post.comments?.length || 0} comments
                </p>
              </Link>
            ))
          ) : (
            <p className="bg-deep-blue p-6 rounded-lg text-light-gray">No posts yet.</p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProfilePage;
