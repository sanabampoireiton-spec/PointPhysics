import React, { useState } from 'react';
function PostForm() {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    // Here you can send the post to your backend API
    console.log('Post submitted:', text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write something..."
        style={{ padding: '0.5rem', width: '70%', marginRight: '0.5rem' }}
      />
      <button type="submit" style={{ padding: '0.5rem 1rem', backgroundColor: '#0b1a34', color: '#f5b301', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Post</button>
    </form>
  );
}

export default PostForm;
