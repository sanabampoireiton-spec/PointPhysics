import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const categories = ["General Physics", "Quantum Mechanics", "Astrophysics", "Relativity", "Particle Physics"];

const CreatePostPage = () => {
    const [authorName, setAuthorName] = useState('');
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [category, setCategory] = useState(categories[0]);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            await fetch('https://physics-point-backend.onrender.com/api/posts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, content, category, authorName }),
            });
            navigate('/forum');
        } catch (err) {
            setError('Failed to create post. Please try again.');
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-space-black text-light-gray">
            <Navbar />
            <main className="flex-grow container mx-auto flex justify-center items-center py-12">
                <div className="w-full max-w-2xl p-8 space-y-6 bg-deep-blue rounded-lg shadow-lg">
                    <h1 className="text-3xl font-bold text-center text-white">Create a New Post</h1>
                    <form onSubmit={onSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="authorName" className="block text-sm font-bold text-electric-cyan">Your Name (Optional)</label>
                            <input 
                                id="authorName" 
                                type="text" 
                                placeholder="Anonymous"
                                value={authorName} 
                                onChange={(e) => setAuthorName(e.target.value)} 
                                className="w-full px-4 py-2 mt-2 bg-space-black border border-deep-blue rounded-md focus:outline-none focus:ring-2 focus:ring-electric-cyan text-light-gray" 
                            />
                        </div>
                         <div>
                            <label htmlFor="category" className="block text-sm font-bold text-electric-cyan">Category</label>
                            <select id="category" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-4 py-2 mt-2 bg-space-black border border-deep-blue rounded-md focus:outline-none focus:ring-2 focus:ring-electric-cyan text-light-gray">
                                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="title" className="block text-sm font-bold text-electric-cyan">Title</label>
                            <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full px-4 py-2 mt-2 bg-space-black border border-deep-blue rounded-md focus:outline-none focus:ring-2 focus:ring-electric-cyan text-light-gray" />
                        </div>
                        <div>
                            <label htmlFor="content" className="block text-sm font-bold text-electric-cyan">Content</label>
                            <textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} required rows="8" className="w-full px-4 py-2 mt-2 bg-space-black border border-deep-blue rounded-md focus:outline-none focus:ring-2 focus:ring-electric-cyan text-light-gray"></textarea>
                        </div>
                        {error && <p className="text-red-400 text-sm">{error}</p>}
                        <div>
                            <button type="submit" className="w-full px-4 py-3 font-bold text-space-black bg-electric-cyan rounded-md hover:opacity-80 focus:outline-none">Submit Post</button>
                        </div>
                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default CreatePostPage;