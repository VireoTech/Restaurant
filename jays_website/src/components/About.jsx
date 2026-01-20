// src/components/About.js
import React from 'react';
import { Users, Award, Clock, MapPin } from 'lucide-react';

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="section-header">
          <h2>About Jay's Original</h2>
          <p>Maseru's favorite burger joint since 2010</p>
        </div>

        <div className="about-content">
          <div className="about-story">
            <div className="story-text">
              <h3>Our Story</h3>
              <p>
                Founded in 2010, Jay's Original started as a small burger joint in Maseru with 
                a simple mission: to serve the most delicious, authentic burgers and kota in town.
              </p>
              <p>
                What began as a humble food stall has grown into Maseru's favorite burger destination, 
                known for our secret sauces, fresh ingredients, and bold flavors that truly "slap".
              </p>
              <p>
                Today, we continue to serve our community with the same passion and quality that 
                made us famous, while constantly innovating our menu to bring you new and exciting flavors.
              </p>
            </div>
            <div className="story-image">
              <img src="https://raw.githubusercontent.com/VireoTech/Restaurant/main/src/assets/jays.jpg?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Jay's Restaurant" />
            </div>
          </div>

          <div className="about-values">
            <h3>Our Values</h3>
            <div className="values-grid">
              <div className="value-card">
                <div className="value-icon">
                  <Users size={32} />
                </div>
                <h4>Community First</h4>
                <p>We're proud to serve Maseru and be part of this amazing community.</p>
              </div>
              
              <div className="value-card">
                <div className="value-icon">
                  <Award size={32} />
                </div>
                <h4>Quality Always</h4>
                <p>Only the freshest ingredients and highest quality standards.</p>
              </div>
              
              <div className="value-card">
                <div className="value-icon">
                  <Clock size={32} />
                </div>
                <h4>Consistent Service</h4>
                <p>The same great taste and service, every single time.</p>
              </div>
              
              <div className="value-card">
                <div className="value-icon">
                  <MapPin size={32} />
                </div>
                <h4>Local Favorite</h4>
                <p>Proudly serving Maseru with authentic local flavors.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;