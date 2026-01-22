import React from 'react';
import './Contact.css';

const Contact = () => {
  const socialLinks = [
    { platform: 'LinkedIn', icon: '👔', handle: 'n_angiel' },
    { platform: 'Facebook', icon: '👥', handle: 'Facebook' }
  ];

  return (
    <div className="contact-container">
      <div className="contact-header">
        <h2 className="section-title">CONTACT</h2>
        <p className="contact-subtitle">
          Looking forward to working with everyone!
        </p>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          {/* Email */}
          <div className="contact-item">
            <div className="contact-icon">📧</div>
            <div className="contact-details">
              <h3>Email</h3>
              <a href="mailto:nyamaiangellah@gmail.com" className="contact-link">
                nyamaiangellah@gmail.com
              </a>
            </div>
          </div>

          {/* Phone */}
          <div className="contact-item">
            <div className="contact-icon">📱</div>
            <div className="contact-details">
              <h3>Phone</h3>
              <a href="tel:+254735732341" className="contact-link">
                +254 735 732 341
              </a>
              <p className="contact-note">Available for calls and WhatsApp</p>
            </div>
          </div>

          {/* Social Media */}
          <div className="contact-item">
            <div className="contact-icon">🌐</div>
            <div className="contact-details">
              <h3>Social Media</h3>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a 
                    key={index}
                    href="#" 
                    className="social-link"
                    onClick={(e) => {
                      e.preventDefault();
                      alert(`Connect with me on ${social.platform}: ${social.handle}`);
                    }}
                  >
                    <span className="social-icon">{social.icon}</span>
                    <span className="social-platform">{social.platform}</span>
                    <span className="social-handle">@{social.handle}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Thank You Message */}
        <div className="thank-you-section">
          <div className="thank-you-icon">🙏</div>
          <div className="thank-you-content">
            <h3 className="thank-you-title">Thank You!</h3>
            <p className="thank-you-message">
              Thank you for taking the time to review my profile. I appreciate your consideration 
              and look forward to the opportunity to contribute to your team's success with my 
              expertise in lead generation and digital marketing.
            </p>
            <p className="thank-you-signature">— Angellah (Angie)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
