import React from 'react';
import './Testimonials.css';

// Import images - adjust paths based on your project structure
import RaphaelImage from '../assets/RaphaelNgula.png';
import PaulImage from '../assets/PaulKuhunya.png';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Raphael Ngula',
      position: 'WPC',
      text: 'Angie is multifaceted in skills, talented, and result oriented. I confidently confirm and affirm she is the type of an individual every modern society would love to work with.',
      image: RaphaelImage,
      color: '#3498db'
    },
    {
      id: 2,
      name: 'Paul Kuhunya',
      position: 'NCBA',
      text: 'A true game changer for my workflow! Angie has taken over my administrative tasks, and it has completely transformed how I manage my time. Her work is consistently excellent and outstanding, allowing me to focus on growing my business without getting bogged down in the details.',
      image: PaulImage,
      color: '#2ecc71'
    }
  ];

  return (
    <div className="testimonials-container">
      <div className="testimonials-header">
        <h2 className="section-title">Client Testimonials</h2>
        <p className="section-subtitle">
          What industry professionals say about working with me
        </p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((testimonial) => (
          <div 
            key={testimonial.id} 
            className="testimonial-card"
            style={{ '--card-color': testimonial.color }}
          >
            <div className="testimonial-header">
              <div className="client-image-container">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="client-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `<div class="client-initial">${testimonial.name.charAt(0)}</div>`;
                  }}
                />
              </div>
              <div className="client-info">
                <h3 className="client-name">{testimonial.name}</h3>
                <p className="client-position">{testimonial.position}</p>
              </div>
              <div className="quote-icon" style={{ color: testimonial.color }}>
                ❝
              </div>
            </div>

            <div className="testimonial-content">
              <p className="testimonial-text">{testimonial.text}</p>
            </div>

            <div className="testimonial-footer">
              <div className="rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span 
                    key={star} 
                    className="star"
                    style={{ color: testimonial.color }}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="testimonials-cta">
        <p className="cta-text">
          Ready to experience exceptional results? <strong>Let's work together!</strong>
        </p>
      </div>
    </div>
  );
};

export default Testimonials;