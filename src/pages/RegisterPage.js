import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const RegisterPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.msg || 'Registration failed');
      }
      navigate('/login');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-parchment text-ink">
      <Navbar />
      <div className="container mx-auto flex justify-center items-center pt-32">
        <div className="w-full max-w-md p-8 space-y-6 bg-paper rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold text-center">Register Account</h1>
          <form onSubmit={onSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-taupe">Name</label>
              <input type="text" name="name" onChange={onChange} required className="w-full px-4 py-2 mt-2 bg-white border border-stone rounded-md focus:outline-none focus:ring-2 focus:ring-taupe" />
            </div>
            <div>
              <label className="block text-sm font-bold text-taupe">Email</label>
              <input type="email" name="email" onChange={onChange} required className="w-full px-4 py-2 mt-2 bg-white border border-stone rounded-md focus:outline-none focus:ring-2 focus:ring-taupe" />
            </div>
            <div>
              <label className="block text-sm font-bold text-taupe">Password</label>
              <input type="password" name="password" onChange={onChange} required minLength="6" className="w-full px-4 py-2 mt-2 bg-white border border-stone rounded-md focus:outline-none focus:ring-2 focus:ring-taupe" />
            </div>
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <div>
              <button type="submit" className="w-full px-4 py-2 font-bold text-white bg-taupe rounded-md hover:bg-ink focus:outline-none">Register</button>
            </div>
          </form>
          <p className="text-center text-sm">
            Already have an account? <Link to="/login" className="font-bold text-taupe hover:underline">Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;