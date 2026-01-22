import React, { useState, useEffect, useRef } from 'react';
import Portfolio1 from "./components/Portfolio1";
import Profile from "./components/Profile";
import Mission from "./components/Mission";
import Certifications from "./components/Certifications";
import Contacts from "./components/Contact";
import SkillSet from "./components/SkillSet";
import Toolkit from "./components/Toolkit";
import Testimonials from "./components/Testimonials";
import MissionApproach from "./components/MissionApproach";
import './App.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const mainContentRef = useRef(null);
  
  const pages = [
    { component: Portfolio1, title: "Portfolio" },
    { component: Profile, title: "Profile" },
    { component: Mission, title: "Mission & Values" },
    { component: Certifications, title: "Certifications" },
    { component: Contacts, title: "Contact" },
    { component: SkillSet, title: "Skills & Expertise" },
    { component: Toolkit, title: "Toolkit" },
    { component: Testimonials, title: "Testimonials" },
    { component: MissionApproach, title: "Mission & Approach" }
  ];

  // Scroll to top whenever currentPage changes
  useEffect(() => {
    // Method 1: Scroll entire window to top
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
    
    // Method 2: Scroll main content container to top
    if (mainContentRef.current) {
      mainContentRef.current.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
    }
    
    // Method 3: For mobile browsers
    document.body.scrollTop = 0; // For Safari
    document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
  }, [currentPage]); // This runs every time currentPage changes

  const CurrentComponent = pages[currentPage].component;
  
  const goToNextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };
  
  const goToPrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };
  
  const goToPage = (index) => {
    setCurrentPage(index);
  };

  return (
    <div className="app">
      {/* Navigation Header */}
      <header className="navigation-header">
        <div className="logo">Angie Portfolio</div>
        <nav className="page-indicator">
          <span className="current-page">{currentPage + 1} / {pages.length}</span>
          <span className="page-title">{pages[currentPage].title}</span>
        </nav>
      </header>

      {/* Main Content with ref for scrolling */}
      <main className="main-content" ref={mainContentRef}>
        <CurrentComponent />
      </main>

      {/* Navigation Footer */}
      <footer className="navigation-footer">
        <button 
          className="nav-button prev-button" 
          onClick={goToPrevPage}
          disabled={currentPage === 0}
        >
          ← Previous
        </button>
        
        {/* Page Dots */}
        <div className="page-dots">
          {pages.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentPage ? 'active' : ''}`}
              onClick={() => goToPage(index)}
              aria-label={`Go to page ${index + 1}`}
            />
          ))}
        </div>
        
        <button 
          className="nav-button next-button" 
          onClick={goToNextPage}
          disabled={currentPage === pages.length - 1}
        >
          Next →
        </button>
      </footer>
    </div>
  );
}