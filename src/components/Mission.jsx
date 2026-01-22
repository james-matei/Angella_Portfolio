import React from 'react';
import './Mission.css'; // Optional CSS file for styling

const Mission = () => {
  const values = [
    {
      letter: 'A',
      word: 'Accountable',
      emoji: '★',
      description: 'Take full ownership of my work'
    },
    {
      letter: 'N',
      word: 'Nurturing',
      emoji: '★',
      description: 'Fostering long-term success for my clients'
    },
    {
      letter: 'G',
      word: 'Growth Mindset',
      emoji: '★',
      description: 'Tackle challenges head-on with resilience'
    },
    {
      letter: 'I',
      word: 'Innovative',
      emoji: '★',
      description: 'Offering creative solutions that drive your business forward'
    },
    {
      letter: 'E',
      word: 'Efficient',
      emoji: '★',
      description: 'Maximize productivity by delivering high-quality work effectively'
    }
  ];

  return (
    <div className="mission-values-container">
      {/* Mission Section */}
      <section className="mission-section">
        <h2 className="section-title">MISSION</h2>
        <p className="mission-statement">
          Help businesses grow by identifying quality leads, conducting targeted outreach, 
          and managing CRM systems efficiently
        </p>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <h2 className="section-title">VALUES</h2>
        <div className="values-grid">
          {values.map((value, index) => (
            <div key={index} className="value-card">
              <div className="value-header">
                <span className="value-letter">{value.letter}</span>
                <div className="value-title">
                  <h3>{value.word}</h3>
                  <span className="value-emoji">{value.emoji}</span>
                </div>
              </div>
              <p className="value-description">{value.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Mission;
