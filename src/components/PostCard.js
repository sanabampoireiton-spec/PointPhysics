import React from 'react';

function PostCard({ post }) {
  return (
    <div style={{ padding: '1rem', backgroundColor: '#fff', borderRadius: '5px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
      <h3>{post.title || 'Untitled Post'}</h3>
      <p>{post.content || post.text || 'No content'}</p>
    </div>
  );
}

export default PostCard;
