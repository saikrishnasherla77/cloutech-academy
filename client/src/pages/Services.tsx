import React from 'react';
import './pages.css';

const Services: React.FC = () => {
  return (
    <main className="page" role="main">
      <section className="section container">
        <h2>Our Services</h2>
        <ul className="list">
          <li>
            <h3>Software Architecture Reviews</h3>
            <p>Independent assessments with actionable recommendations on reliability, security, and scalability.</p>
          </li>
          <li>
            <h3>Cloud & DevOps</h3>
            <p>CI/CD setup, infrastructure-as-code, cost optimization, and operational excellence.</p>
          </li>
          <li>
            <h3>Delivery Management</h3>
            <p>Roadmaps, team processes, and metrics to ship high-quality features faster.</p>
          </li>
        </ul>
      </section>
    </main>
  );
};

export default Services;




