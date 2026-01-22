
import React from 'react';
import './Profile.css'; // Optional CSS file for styling

const Profile = () => {
  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>Hello, I'm <span className="highlight">Angellah</span>.</h1>
        <p className="subtitle">You can call me <span className="highlight">Angie</span>.</p>
      </div>
      
      <div className="profile-content">
        <p className="intro">
          I am a highly skilled lead generation specialist with a robust background in lead sourcing, 
          digital marketing, and sales development.
        </p>
        
        <div className="skills-section">
          <h2 className="section-title">ABOUT ME</h2>
          <div className="skills-grid">
            <div className="skill-item">
              <h3>Market Research</h3>
              <p>Expert in analyzing markets to identify opportunities</p>
            </div>
            <div className="skill-item">
              <h3>Lead Identification</h3>
              <p>Skilled at finding and targeting potential customers</p>
            </div>
            <div className="skill-item">
              <h3>Lead Qualification</h3>
              <p>Proficient in assessing lead quality and potential</p>
            </div>
            <div className="skill-item">
              <h3>Relationship Nurturing</h3>
              <p>Experienced in developing potential business relationships</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;