import React from 'react';
import './SkillSet.css';

const SkillSet = () => {
  const skillCategories = [
    {
      title: 'Market Research',
      icon: '📊',
      skills: [
        'Lead Generation & B2B Lead Generation',
        'Prospect List & List Building',
        'Email Marketing & Campaign Creation',
        'Cold Calling & Appointment Setting'
      ],
      color: '#3498db'
    },
    {
      title: 'Lead Identification & Lead Qualification',
      icon: '🎯',
      skills: [
        'Lead Management & Lead Nurturing',
        'Business Development',
        'Data Scraping & Web Scraping',
        'CRM Systems',
        'Salesforce'
      ],
      color: '#2ecc71'
    },
    {
      title: 'Lead Management & Lead Nurturing',
      icon: '🤝',
      skills: [
        'Administrative Support',
        'Customer Support',
        'Social Media Management',
        'Content Creation',
        'Project Management'
      ],
      color: '#9b59b6'
    }
  ];

  return (
    <div className="skills-container">
      <div className="skills-header">
        <h2 className="section-title">Skills and Expertise</h2>
        <p className="section-subtitle">
          Comprehensive skill set developed through hands-on experience and professional certifications
        </p>
      </div>

      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <div 
            key={index} 
            className="skill-category-card"
            style={{ '--category-color': category.color }}
          >
            <div className="category-header">
              <div className="category-icon" style={{ backgroundColor: category.color }}>
                {category.icon}
              </div>
              <h3 className="category-title">{category.title}</h3>
            </div>

            <div className="skills-list">
              {category.skills.map((skill, skillIndex) => (
                <div key={skillIndex} className="skill-item">
                  <span className="skill-bullet" style={{ backgroundColor: category.color }}></span>
                  <span className="skill-text">{skill}</span>
                </div>
              ))}
            </div>

            <div className="category-footer">
              <span className="expertise-level">
                <span className="level-dots">
                  <span className="dot active" style={{ backgroundColor: category.color }}></span>
                  <span className="dot active" style={{ backgroundColor: category.color }}></span>
                  <span className="dot active" style={{ backgroundColor: category.color }}></span>
                  <span className="dot active" style={{ backgroundColor: category.color }}></span>
                  <span className="dot" style={{ borderColor: category.color }}></span>
                </span>
                <span className="level-text">Expert Level</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="skills-summary">
        <div className="summary-icon">🚀</div>
        <div className="summary-content">
          <h3 className="summary-title">Versatile Skill Set</h3>
          <p className="summary-text">
            Combining technical expertise with strategic business development skills to deliver 
            comprehensive lead generation and management solutions. From initial market research 
            to final relationship nurturing, I provide end-to-end support for business growth.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SkillSet;