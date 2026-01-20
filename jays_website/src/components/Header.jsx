// src/components/Header.jsx
import React, { useState, useEffect } from 'react';
import { ShoppingCart, Phone, MessageSquare, MapPin, Menu, X } from 'lucide-react';
import JaysLogo from '../assets/Jays-logo.jpeg'; // Just import, no curly braces

const Header = ({ cartCount, onCartClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'menu', 'delivery', 'about', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.offsetTop;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };
  
  return (
    <>
    <header className="header">
      <div className="header-top-bar">
        <div className="container">
          <div className="top-bar-content">
            <div className="location-info">
              <MapPin size={14} />
              <span>Opposite Lehakoe, Near Puma Filling Station, Maseru 100</span>
            </div>
            <div className="contact-top">
              <Phone size={14} />
              <span>5814 1890 | 6895 7418</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="header-main">
        <div className="container">
          {/* Logo and Brand */}
          <div className="brand">
            <div className="logo-container">
              {/* Use the imported logo */}
              <img src={JaysLogo} alt="Jay's Original Logo" className="logo-image" />
            </div>
            <div className="brand-tagline">
              <span className="tagline">THE BURGER THAT SLAPS</span>
            </div>
          </div>
          
          {/* Desktop Navigation */}
            <nav className="nav desktop-nav">
              <button 
                className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
                onClick={() => scrollToSection('home')}
              >
                Home
              </button>
              <button 
                className={`nav-link ${activeSection === 'menu' ? 'active' : ''}`}
                onClick={() => scrollToSection('menu')}
              >
                Menu
              </button>
              <button 
                className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
                onClick={() => scrollToSection('about')}
              >
                About
              </button>
              <button 
                className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
                onClick={() => scrollToSection('contact')}
              >
                Contact
              </button>
            </nav>
            
            <button 
              className="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            <div className="header-actions">
              <a href="tel:58141890" className="call-btn">
                <Phone size={20} />
                <span>Order Now</span>
              </a>
              <button className="cart-btn" onClick={onCartClick}>
                <ShoppingCart size={22} />
                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
              </button>
            </div>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>
            <nav className="mobile-nav">
              <button 
                className="mobile-nav-link"
                onClick={() => scrollToSection('home')}
              >
                Home
              </button>
              <button 
                className="mobile-nav-link"
                onClick={() => scrollToSection('menu')}
              >
                Menu
              </button>
              <button 
                className="mobile-nav-link"
                onClick={() => scrollToSection('about')}
              >
                About
              </button>
              <button 
                className="mobile-nav-link"
                onClick={() => scrollToSection('contact')}
              >
                Contact
              </button>
            </nav>
            <div className="mobile-contact">
              <a href="tel:58141890" className="mobile-phone">
                <Phone size={20} />
                <span>5814 1890</span>
              </a>
              <a href="tel:68957418" className="mobile-phone">
                <Phone size={20} />
                <span>6895 7418</span>
              </a>
              <button className="mobile-cart-btn" onClick={onCartClick}>
                <ShoppingCart size={20} />
                <span>View Cart ({cartCount})</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};


export default Header;