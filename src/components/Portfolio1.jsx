// components/Portfolio1.jsx
import React from 'react';
import './Portfolio1.css';
// IMPORTANT: Check the actual path of your image
import AngellaImage from '../assets/angella.png'; // Changed from './src/assets/'

const Portfolio1 = () => {
  return (
    <div className="portfolio-container">
      {/* Image at the top */}
      <div className="image-section">
        <img 
          src={AngellaImage} 
          alt="Angella" 
          className="profile-image"
        />
      </div>
      
      {/* Main Name Section */}
      <div className="name-section">
        <div className="first-name">ANGELLAH</div>
        <div className="last-name">NYAMAI</div>
      </div>
      
      {/* Contact Info Section */}
      <div className="contact-section">
        <div className="email">nyamaiangellah@gmail.com</div>
        <div className="separator">    </div>
        <div className="handle">@angie</div>
      </div>
      
      {/* Title Section */}
      <div className="title-section">
        <div className="title">LEAD GENERATION SPECIALIST</div>
      </div>
    </div>
  );
};






export default Portfolio1;