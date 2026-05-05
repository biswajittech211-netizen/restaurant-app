import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <section className="hero">
        <h1>Experience True Culinary Art</h1>
        <p>Discover flavors that tell a story. Authentic, fresh, and unforgettable.</p>
        <div className="hero-btns">
          <Link to="/menu" className="btn btn-primary">View Menu</Link>
          <Link to="/register" className="btn btn-secondary">Join Us</Link>
        </div>
      </section>

      <section className="section about">
        <div className="about-content">
          <h2 className="title">Our Story</h2>
          <p>
            At the heven, we believe that food is more than just sustenance; it's an experience.
            Founded in 2025, our chefs have been passionate about bringing the finest ingredients
            together to create dishes that delight the senses. Come and taste the difference.
          </p>
        </div>
      </section>

      <section className="section hours">
        <div className="container">
          <h2 className="title">Working Hours</h2>
          <ul className="hours-list">
            <li><span>Monday - Friday</span> <span>10:00 AM - 10:00 PM</span></li>
            <li><span>Saturday</span> <span>11:00 AM - 11:00 PM</span></li>
            <li><span>Sunday</span> <span>Closed</span></li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Home;
