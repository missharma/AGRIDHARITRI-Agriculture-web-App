import React from 'react';

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <h2>About <span className="highlight">AgriDharitri</span></h2>
        <p>
          <strong>AgriDharitri</strong> bridges the gap between traditional and modern farming, making agricultural learning simple and engaging for everyone.
        </p>
        <p>
          Our mission is to promote sustainable agriculture and empower farmers, students, and enthusiasts with practical knowledge.
        </p>

        <div className="slogan-box">
          <h3>🌾 Our Vision 🌾</h3>
          <ul>
            <li><q><strong>Agriculture:</strong> The Heart of India — Nourishing Lives and Cultures.</q></li>
            <li><q><strong>From Soil to Soul —</strong> Agriculture Powers India’s Future.</q></li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
