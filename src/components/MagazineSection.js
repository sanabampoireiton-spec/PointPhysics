// src/components/MagazineSection.js (Updated Code)

import React from 'react';
import { Link } from 'react-router-dom'; // 1. Import the Link component
import magazineCover from '../assets/quantum-leaf-cover.jpg';

const MagazineSection = () => {
  return (
    // ... other JSX code ...
    <div className="text-left">
      {/* ... image, title, etc. ... */}

      {/* 2. Replace the <button> with a <Link> component */}
      <Link
        to="/magazine" // 3. Set the destination URL to the route we defined in App.js
        className="bg-medium-purple text-white font-bold py-3 px-6 rounded-lg hover:bg-purple-light transition-colors"
      >
        Read All Issues {/* 4. (Optional) Update text for clarity */}
      </Link>
    </div>
    // ... other JSX code ...
  );
};

export default MagazineSection;