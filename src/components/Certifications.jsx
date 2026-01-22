
import React from 'react';
import './Certifications.css';

const Certifications = () => {
  const certifications = [
    {
      title: 'Certified Virtual Assistant',
      badge: '📄',
      category: 'Administrative',
      color: '#3498db'
    },
    {
      title: 'Certified Blackbelt Tutor 1MT Ambassador',
      badge: '🥋',
      category: 'Education & Mentorship',
      color: '#2ecc71'
    },
    {
      title: 'Certified ICT Professional',
      badge: '💻',
      category: 'Technology',
      color: '#9b59b6'
    },
    {
      title: 'Certified Technical Trainer',
      badge: '👨‍🏫',
      category: 'Training & Development',
      color: '#e74c3c'
    }
  ];

  return (
    <div className="certifications-container">
      <div className="certifications-header">
        <h2 className="section-title">PROFESSIONAL CERTIFICATIONS</h2>
        <p className="section-subtitle">
          Validated expertise across multiple disciplines to deliver exceptional service
        </p>
      </div>

      <div className="certifications-grid">
        {certifications.map((cert, index) => (
          <div 
            key={index} 
            className="certification-card"
            style={{ '--card-color': cert.color }}
          >
            <div className="certification-badge" style={{ backgroundColor: cert.color }}>
              <span className="badge-icon">{cert.badge}</span>
            </div>
            
            <div className="certification-content">
              <h3 className="certification-title">{cert.title}</h3>
              
              <div className="certification-category">
                <span 
                  className="category-tag" 
                  style={{ 
                    backgroundColor: `${cert.color}20`,
                    color: cert.color
                  }}
                >
                  {cert.category}
                </span>
              </div>
              
              <div className="certification-footer">
                <span className="certified-label">✓ Verified Certification</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="certifications-cta">
        <p className="cta-text">
          <strong>Certified Expertise:</strong> Each certification represents validated skills and 
          professional standards in my respective fields.
        </p>
      </div>
    </div>
  );
};

export default Certifications;