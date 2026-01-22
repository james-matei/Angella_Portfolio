import React from 'react';
import './Toolkit.css';

const Toolkit = () => {
  const toolkitCategories = [
    {
      title: 'Lead Generation',
      icon: '🎯',
      tools: ['Up.ai', 'ZoomInfo', 'Cognism', 'Apollo', 'Lusha', 'Seamless.AI', 'lead411', 'Salesintel', 'hunter', 'RocketReach'],
      color: '#3498db',
      description: 'Advanced tools for identifying and sourcing quality leads'
    },
    {
      title: 'Collaboration/Productivity',
      icon: '🤝',
      tools: ['1-Collaboration', '2-Commercials', '3-Megapoint', '4-Appointments', '5-Attendances'],
      color: '#2ecc71',
      description: 'Tools for team collaboration and workflow optimization'
    },
    {
      title: 'Social Media/Market Research',
      icon: '📱',
      tools: ['Mailer', 'Mailchimp'],
      color: '#9b59b6',
      description: 'Platforms for social engagement and market analysis'
    },
    {
      title: 'Email Marketing',
      icon: '📧',
      tools: ['mails', 'Mailchimp'],
      color: '#e74c3c',
      description: 'Tools for creating and managing email campaigns'
    },
    {
      title: 'Others',
      icon: '🌐',
      tools: ['Booking.com', 'Expedia', 'Airbnb', 'TripAdvisor', 'Hotels.com', 'HRS'],
      color: '#f39c12',
      description: 'Additional platforms and services'
    },
    {
      title: 'CRM',
      icon: '📊',
      tools: ['HubSpot', 'Salesforce'],
      color: '#1abc9c',
      description: 'Customer Relationship Management systems'
    },
    {
      title: 'Calling',
      icon: '📞',
      tools: ['Globfone', 'RABBITR'],
      color: '#d35400',
      description: 'Communication and calling platforms'
    },
    {
      title: 'Graphic Design',
      icon: '🎨',
      tools: ['Canva', 'CapCut', 'N'],
      color: '#8e44ad',
      description: 'Design and multimedia editing tools'
    },
    {
      title: 'Project Management',
      icon: '📋',
      tools: ['Trello', 'Jira', 'Asana'],
      color: '#34495e',
      description: 'Tools for project planning and tracking'
    }
  ];

  return (
    <div className="toolkit-container">
      <div className="toolkit-header">
        <h2 className="section-title">CY TOOLKIT</h2>
        <p className="section-subtitle">
          Comprehensive suite of tools and platforms I leverage to deliver exceptional results
        </p>
      </div>

      <div className="toolkit-grid">
        {toolkitCategories.map((category, index) => (
          <div 
            key={index} 
            className="toolkit-card"
            style={{ '--card-color': category.color }}
          >
            <div className="card-header">
              <div className="category-icon" style={{ backgroundColor: category.color }}>
                {category.icon}
              </div>
              <div className="category-info">
                <h3 className="category-title">{category.title}</h3>
                <p className="category-description">{category.description}</p>
              </div>
            </div>

            <div className="tools-list">
              {category.tools.map((tool, toolIndex) => (
                <span key={toolIndex} className="tool-tag">
                  {tool}
                </span>
              ))}
            </div>

            <div className="card-footer">
              <span className="tools-count">
                {category.tools.length} {category.tools.length === 1 ? 'Tool' : 'Tools'}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="toolkit-footer">
        <div className="footer-icon">🛠️</div>
        <div className="footer-content">
          <h3 className="footer-title">CY TOOLKIT</h3>
          <p className="footer-text">
            Proficient in a diverse range of modern tools and platforms that enable me to work 
            efficiently and effectively across all aspects of lead generation, project management, 
            and digital marketing.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Toolkit;