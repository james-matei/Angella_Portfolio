import React from 'react';
import './MissionApproach.css';

const MissionApproach = () => {
  const missionPoints = [
    {
      title: 'Your Success Is My Mission',
      icon: '🚀',
      description: 'I’m not just a virtual assistant—I’m your partner in success. I strive to exceed expectations with every project, freeing up your time and delivering results that propel your business forward.',
      color: '#3498db'
    },
    {
      title: 'Seamless Communication',
      icon: '💬',
      description: 'Working with me feels like having a trusted in-house team member. My commitment to transparency, timely updates, and open communication ensures that every task, big or small, is handled with care.',
      color: '#2ecc71'
    },
    {
      title: 'Streamlining Operations',
      icon: '⚙️',
      description: 'With my expertise in CRM tools, I create smoother workflows. I specialize in identifying areas of inefficiency and turning them into opportunities for productivity.',
      color: '#9b59b6'
    },
    {
      title: 'Client-Centered Focus',
      icon: '🤝',
      description: 'My experience in customer service allows me to deliver exceptional service, ensuring your clients are always satisfied, informed, and engaged.',
      color: '#e74c3c'
    },
    {
      title: 'Adaptability',
      icon: '🔄',
      description: 'Every client is unique, and I pride myself on adapting to your specific needs, systems, and goals. I bring a flexible, solutions-oriented approach that makes me a true extension of your team.',
      color: '#f39c12'
    }
  ];

  return (
    <div className="mission-approach-container">
      <div className="mission-approach-header">
        <h2 className="section-title">My Mission & Approach</h2>
        <p className="section-subtitle">
          More than just services—a partnership dedicated to your growth and success
        </p>
      </div>

      <div className="mission-points-grid">
        {missionPoints.map((point, index) => (
          <div 
            key={index} 
            className="mission-point-card"
            style={{ '--point-color': point.color }}
          >
            <div className="point-header">
              <div className="point-icon-container" style={{ backgroundColor: point.color }}>
                <span className="point-icon">{point.icon}</span>
              </div>
              <h3 className="point-title">{point.title}</h3>
            </div>
            
            <div className="point-content">
              <p className="point-description">{point.description}</p>
            </div>
            
            <div className="point-connector" style={{ backgroundColor: point.color }}>
              <div className="connector-circle"></div>
            </div>
          </div>
        ))}
      </div>

      <div className="mission-closing">
        <div className="closing-icon">✨</div>
        <div className="closing-content">
          <h3 className="closing-title">Ready to Transform Your Workflow?</h3>
          <p className="closing-text">
            Let's partner together to streamline your operations, enhance your customer experience, 
            and drive your business forward with precision and care.
          </p>
          <div className="closing-cta">
            <span className="cta-highlight">Your success story starts here.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionApproach;