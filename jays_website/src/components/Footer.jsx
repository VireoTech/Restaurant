// src/components/Footer.js
import React from 'react';
import { Phone, MapPin, Clock, Mail, Facebook, Instagram, Truck } from 'lucide-react';

const Footer = () => {
  const openingHours = [
    { day: 'Monday', time: '08:00 - 20:00' },
    { day: 'Tuesday', time: '08:00 - 20:00' },
    { day: 'Wednesday', time: '08:00 - 20:00' },
    { day: 'Thursday', time: '08:00 - 20:00' },
    { day: 'Friday', time: '08:00 - 20:00' },
    { day: 'Saturday', time: '09:00 - 20:00' },
    { day: 'Sunday', time: '09:00 - 20:00' }
  ];

  return (
    <footer className="footer" id="contact">
      {/* Newsletter */}
      <div className="newsletter">
        <div className="container">
          <div className="newsletter-content">
            <h3>Get Special Offers</h3>
            <p>Subscribe to get exclusive deals and updates</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Enter your email" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Column */}
            <div className="footer-column">
              <div className="footer-brand">
                <div className="footer-logo">
                  <span className="logo-text">JAY'S</span>
                  <span className="logo-subtext">ORIGINAL</span>
                </div>
                <p className="footer-tagline">The Burger That Slaps</p>
                <p className="footer-description">
                  Serving Maseru with the best burgers, kota, and wings since 2010. 
                  Fresh ingredients, bold flavors, unforgettable taste.
                </p>
                <div className="social-links">
                  <a href="#" className="social-link">
                    <Facebook size={20} />
                  </a>
                  <a href="#" className="social-link">
                    <Instagram size={20} />
                  </a>
                  <a href="https://wa.me/26658141890" className="social-link whatsapp">
                    <span>💬</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Column */}
            <div className="footer-column">
              <h4>Contact Info</h4>
              <div className="contact-items">
                <div className="contact-item">
                  <MapPin size={18} />
                  <div>
                    <strong>Address</strong>
                    <p>Opposite Lehakoe, Near Puma Filling Station<br />Maseru 100</p>
                  </div>
                </div>
                <div className="contact-item">
                  <Phone size={18} />
                  <div>
                    <strong>Call Us</strong>
                    <p>5814 1890<br />6895 7418</p>
                  </div>
                </div>
                <div className="contact-item">
                  <Mail size={18} />
                  <div>
                    <strong>Email</strong>
                    <p>order@jaysoriginal.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours Column */}
            <div className="footer-column">
              <h4>Opening Hours</h4>
              <div className="hours-table">
                {openingHours.map((hour, index) => (
                  <div key={index} className="hour-row">
                    <span className="day">{hour.day}</span>
                    <span className="time">{hour.time}</span>
                  </div>
                ))}
              </div>
              <div className="delivery-info">
                <Truck size={18} />
                <div>
                  <strong>Delivery Hours</strong>
                  <p>Same as opening hours<br />30-45 minute delivery time</p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-column">
              <h4>Quick Links</h4>
              <div className="quick-links">
                <a href="#menu">View Full Menu</a>
                <a href="#combos">Special Combos</a>
                <a href="https://wa.me/26658141890">Order on WhatsApp</a>
                <a href="tel:58141890">Call to Order</a>
                <a href="#">Leave a Review</a>
                <a href="#">Track Order</a>
              </div>
              <div className="payment-methods">
                <span>We Accept:</span>
                <div className="payment-icons">
                  <span className="payment-icon">💵</span>
                  <span className="payment-icon">💳</span>
                  <span className="payment-icon">📱</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container">
          <div className="bottom-content">
            <p>&copy; {new Date().getFullYear()} Jay's Original Restaurant. All rights reserved.</p>
            <div className="footer-notes">
              <span>"Have you checked in on facebook?" - Please review us!</span>
              <span>All prices in Maloti (M)</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;