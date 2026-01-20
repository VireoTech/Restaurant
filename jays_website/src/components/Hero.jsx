// src/components/Hero.js
import React from 'react';
import { ChevronDown, Star, Phone, Clock, Truck, Award } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero" id="home">
      {/* Background Image with Overlay */}
      <div className="hero-background-image">
        <div className="image-overlay"></div>
      </div>
      
      <div className="hero-content container">
        <div className="hero-badge">
          <Award size={20} />
          <span>Maseru's Favorite Burger Joint</span>
        </div>
        
        <h1 className="hero-title">
          <span className="title-line">CRISPY, JUICY,</span>
          <span className="title-line highlight">FLAVOR-PACKED</span>
          <span className="title-line">BURGERS & KOTA</span>
        </h1>
        
        <p className="hero-description">
          Experience the authentic taste of Jay's Original - where every bite delivers 
          fresh ingredients, secret sauces, and bold flavors that will make your taste buds dance!
        </p>
        
        <div className="hero-features">
          <div className="feature">
            <Clock size={24} />
            <div>
              <h4>Open Daily</h4>
              <p>8AM - 8PM Weekdays<br/>9AM - 8PM Weekends</p>
            </div>
          </div>
          <div className="feature">
            <Truck size={24} />
            <div>
              <h4>Fast Delivery</h4>
              <p>30-45 minute delivery<br/>Free over M200</p>
            </div>
          </div>
          <div className="feature">
            <Star size={24} />
            <div>
              <h4>Rated 4.8</h4>
              <p>500+ 5-star reviews<br/>Local favorite</p>
            </div>
          </div>
        </div>
        
        <div className="hero-cta">
          <a href="#menu" className="btn btn-primary">
            <span>View Full Menu</span>
            <ChevronDown size={20} />
          </a>
          <a href="tel:58141890" className="btn btn-secondary">
            <Phone size={20} />
            <span>Call to Order</span>
          </a>
        </div>
        
        <div className="scroll-indicator">
          <span>Scroll to explore</span>
          <div className="scroll-line"></div>
        </div>
      </div>
      
      {/* Floating food images */}
      <div className="floating-images">
        <div className="float-item burger">
          <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" alt="Jay's Burger" />
        </div>
        <div className="float-item wings">
          <img src="https://images.unsplash.com/photo-1567620832903-9fc6debc209f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" alt="Chicken Wings" />
        </div>
        <div className="float-item kota">
          <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" alt="Kota" />
        </div>
      </div>
    </section>
  );
};

export default Hero;