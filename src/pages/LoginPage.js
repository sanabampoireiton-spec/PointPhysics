import React, { useState, useContext } from 'react'; // Import useContext
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext'; // Import AuthContext
import Navbar from '../components/Navbar';

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useContext(AuthContext); // Get the login function from context

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.msg || 'Login failed');
      }
      
      // Use the context function to handle login
      login(data.token); 
      
      // Navigate to the homepage on success
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-off-white text-charcoal">
      <Navbar />
      <div className="container mx-auto flex justify-center items-center pt-32">
        <div className="w-full max-w-md p-8 space-y-6 bg-mint-cream rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold text-center">Login</h1>
          <form onSubmit={onSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-sage-green">Email</label>
              <input type="email" name="email" onChange={onChange} required className="w-full px-4 py-2 mt-2 bg-white border border-seafoam-green rounded-md focus:outline-none focus:ring-2 focus:ring-sage-green" />
            </div>
            <div>
              <label className="block text-sm font-bold text-sage-green">Password</label>
              <input type="password" name="password" onChange={onChange} required className="w-full px-4 py-2 mt-2 bg-white border border-seafoam-green rounded-md focus:outline-none focus:ring-2 focus:ring-sage-green" />
            </div>
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <div>
              <button type="submit" className="w-full px-4 py-2 font-bold text-white bg-sage-green rounded-md hover:bg-charcoal focus:outline-none">Login</button>
            </div>
          </form>
          <p className="text-center text-sm">
            Don't have an account? <Link to="/register" className="font-bold text-sage-green hover:underline">Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;