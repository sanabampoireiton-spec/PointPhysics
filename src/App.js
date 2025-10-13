import React from "react";
import { Routes, Route } from 'react-router-dom';
import "./index.css";

// Component & Page Imports
import PrivateRoute from "./components/PrivateRoute";
import HomePage from "./pages/HomePage";
import MagazinePage from "./pages/MagazinePage";
import ArticlePage from "./pages/ArticlePage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import ForumPage from "./pages/ForumPage"; // Import ForumPage
import CreatePostPage from "./pages/CreatePostPage"; // Import CreatePostPage

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/magazine" element={<MagazinePage />} />
      <Route path="/magazine/issue/:issueId" element={<ArticlePage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forum" element={<ForumPage />} /> {/* Add ForumPage route */}

      {/* Private Routes */}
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