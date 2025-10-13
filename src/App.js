import React from "react";
import { Routes, Route } from 'react-router-dom';
import "./index.css";

// Page Imports
import HomePage from "./pages/HomePage";
import MagazinePage from "./pages/MagazinePage";
import ArticlePage from "./pages/ArticlePage";
import ForumPage from "./pages/ForumPage";
import CreatePostPage from "./pages/CreatePostPage";
import PostPage from "./pages/PostPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/magazine" element={<MagazinePage />} />
      <Route path="/magazine/issue/:issueId" element={<ArticlePage />} />
      <Route path="/forum" element={<ForumPage />} />
      <Route path="/forum/post/:postId" element={<PostPage />} />
      {/* The create post page is now public */}
      <Route path="/create-post" element={<CreatePostPage />} />
    </Routes>
  );
}

export default App;