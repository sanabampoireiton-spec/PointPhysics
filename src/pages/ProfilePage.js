import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ProfilePage = () => {
  const { userId } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`https://physics-point-backend.onrender.com/api/users/${userId}`);
        if (!res.ok) throw new Error('User not found');
        const data = await res.json();
        setProfile(data);
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [userId]);

  if (loading) {
    return <div className="min-h-screen bg-off-white flex justify-center items-center"><h1 className="text-3xl text-charcoal">Loading Profile...</h1></div>;
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-off-white text-center">
        <Navbar />
        <h1 className="text-4xl text-charcoal mt-20">User not found!</h1>
        <Link to="/forum" className="text-sage-green mt-4 inline-block">Back to Forum</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-off-white text-charcoal font-sans">
      <Navbar />
      <main className="flex-grow container mx-auto px-6 py-12">
        {/* Profile Header */}
        <div className="bg-white p-8 rounded-lg shadow-md mb-8">
          <h1 className="text-4xl font-bold">{profile.user.name}</h1>
          <p className="text-gray-500 mt-2">Member since {new Date(profile.user.date).toLocaleDateString()}</p>
        </div>

        {/* User's Posts */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Posts by {profile.user.name}</h2>
          <div className="space-y-4">
            {profile.posts.length > 0 ? (
              profile.posts.map(post => (
                <Link to={`/forum/post/${post._id}`} key={post._id} className="block bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <h3 className="text-2xl font-bold text-charcoal hover:text-sage-green transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Posted on {new Date(post.date).toLocaleDateString()}
                  </p>
                </Link>
              ))
            ) : (
              <p className="bg-white p-6 rounded-lg shadow-md">This user has not created any posts yet.</p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProfilePage;