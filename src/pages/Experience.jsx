import React from "react";
import "./pages.css";
const Experience = () => {
  return (
    <div className="experience-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay">
          <h1>Our Experience & Skills</h1>
          <p>
            Over a decade of capturing life’s boundless moments — from intimate
            weddings to grand corporate events — Boundless Moments brings
            unmatched creativity, technical expertise, and passion for
            storytelling through photography.
          </p>
        </div>
      </section>

      {/* Experience Section */}
      <section className="content-section">
        <h2>Experience</h2>
        <p>
          As a team, we have built a portfolio that spans diverse photography
          styles and locations. Our combined 12+ years of professional
          experience covers weddings, portraits, commercial advertising, travel
          documentaries, and international photography assignments.
        </p>
        <div className="timeline">
          <div className="timeline-item">
            <span className="year">2015</span>
            <p>
              Founded Boundless Moments after years of individual freelancing.
            </p>
          </div>
          <div className="timeline-item">
            <span className="year">2018</span>
            <p>
              Covered our 100th wedding shoot and expanded into corporate
              photography.
            </p>
          </div>
          <div className="timeline-item">
            <span className="year">2020</span>
            <p>First international assignment — event coverage in Singapore.</p>
          </div>
          <div className="timeline-item">
            <span className="year">2023</span>
            <p>Won National Photography Award for Best Wedding Photographer.</p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="content-section skills-section">
        <h2>Our Skills</h2>
        <div className="skills-grid">
          <div>
            <h3>Photography</h3>
            <ul>
              <li>Portrait, Fashion, Event, Wildlife, Product, Aerial</li>
              <li>Lighting mastery for indoor & outdoor environments</li>
            </ul>
          </div>
          <div>
            <h3>Post-Processing</h3>
            <ul>
              <li>Adobe Photoshop, Lightroom, Capture One</li>
              <li>Advanced retouching & colour grading</li>
            </ul>
          </div>
          <div>
            <h3>Technical</h3>
            <ul>
              <li>Studio & on-location setups</li>
              <li>Drone photography & 4K video production</li>
            </ul>
          </div>
          <div>
            <h3>Soft Skills</h3>
            <ul>
              <li>Creative direction & client communication</li>
              <li>Team coordination under tight deadlines</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="content-section awards-section">
        <h2>Awards & Recognition</h2>
        <p>
          Our dedication to the craft has been recognized both nationally and
          internationally. These awards reflect our consistent quality,
          creativity, and attention to detail.
        </p>
        <div className="awards-list">
          <div className="award-item">
            <img
              src="https://joabsmithphotography.co.uk/wp-content/uploads/2023/01/TWIA-winner-scaled.jpg"
              alt="Award"
            />
            <p>Best Wedding Photographer – National Photography Awards, 2023</p>
          </div>
          <div className="award-item">
            <img
              src="https://i0.wp.com/www.alphaadventuretreks.com/blog/wp-content/uploads/2023/01/Spring-Treks-in-Nepal.jpeg?fit=1200%2C700&ssl=1"
              alt="Award"
            />
            <p>1st Place – Landscape Category, Nepal Photo Fest 2022</p>
          </div>
          <div className="award-item">
            <img
              src="https://www.behindtheshutter.com/wp-content/uploads/2021/12/Chelsea-Fausel-Fausel-Imagery.jpg"
              alt="Award"
            />
            <p>Featured in Shutter Magazine – 2021</p>
          </div>
        </div>
      </section>

      {/* Accomplishments Section */}
      <section className="content-section accomplishments-section">
        <h2>Accomplishments</h2>
        <div className="stats-grid">
          <div>
            <h3>500+</h3>
            <p>Events Covered</p>
          </div>
          <div>
            <h3>200+</h3>
            <p>Satisfied Clients</p>
          </div>
          <div>
            <h3>15+</h3>
            <p>Publications & Features</p>
          </div>
          <div>
            <h3>5+</h3>
            <p>Countries Worked In</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Experience;
