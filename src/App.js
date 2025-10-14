import React from "react";
import { Routes, Route } from 'react-router-dom';
import "./index.css";
import HomePage from "./pages/HomePage";
import MagazinePage from "./pages/MagazinePage";
import ArticlePage from "./pages/ArticlePage";
import ForumPage from "./pages/ForumPage";
import CreatePostPage from "./pages/CreatePostPage";
import PostPage from "./pages/PostPage";
// ProfilePage is removed as it depends on user IDs

function App() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/magazine" element={<MagazinePage />} />
            <Route path="/magazine/issue/:issueId" element={<ArticlePage />} />
            <Route path="/forum" element={<ForumPage />} />
            <Route path="/forum/post/:postId" element={<PostPage />} />
            <Route path="/create-post" element={<CreatePostPage />} />
        </Routes>
    );
}
export default App;