import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const API = 'https://physics-point-backend.onrender.com';

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch(`${API}/api/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.msg || 'Login failed');
      login(data.token);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-space-black text-light-gray font-sans">
      <Navbar />
      <div className="container mx-auto flex justify-center items-center pt-24 px-4">
        <div className="w-full max-w-md p-8 space-y-6 bg-deep-blue rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold text-center text-white">Login</h1>
          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-electric-cyan mb-1">Email</label>
              <input
                type="email"
                name="email"
                onChange={onChange}
                required
                className="w-full px-4 py-2 bg-space-black border border-deep-blue rounded-md focus:outline-none focus:ring-2 focus:ring-electric-cyan text-light-gray"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-electric-cyan mb-1">Password</label>
              <input
                type="password"
                name="password"
                onChange={onChange}
                required
                className="w-full px-4 py-2 bg-space-black border border-deep-blue rounded-md focus:outline-none focus:ring-2 focus:ring-electric-cyan text-light-gray"
              />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="w-full px-4 py-3 font-bold text-space-black bg-electric-cyan rounded-md hover:opacity-80 disabled:opacity-50 transition-opacity"
            >
              {submitting ? 'Logging in...' : 'Login'}
            </button>
          </form>
          <p className="text-center text-sm text-light-gray">
            Don't have an account?{' '}
            <Link to="/register" className="font-bold text-electric-cyan hover:underline">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
