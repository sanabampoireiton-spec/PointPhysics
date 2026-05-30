import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './index.css';
import HomePage from './pages/HomePage';
import MagazinePage from './pages/MagazinePage';
import ArticlePage from './pages/ArticlePage';
import ForumPage from './pages/ForumPage';
import CreatePostPage from './pages/CreatePostPage';
import PostPage from './pages/PostPage';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/magazine" element={<MagazinePage />} />
      <Route path="/magazine/issue/:issueId" element={<ArticlePage />} />
      <Route path="/forum" element={<ForumPage />} />
      <Route path="/forum/post/:postId" element={<PostPage />} />
      <Route path="/forum/user/:userId" element={<ProfilePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/create-post"
        element={
          <PrivateRoute>
            <CreatePostPage />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;
