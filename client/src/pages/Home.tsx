import React from 'react';
import './pages.css';

const Home: React.FC = () => {
  return (
    <main className="page" role="main">
      <section className="hero">
        <div className="container">
          <h1 className="hero__title">Expert Consultancy Services</h1>
          <p className="hero__subtitle">We help organizations deliver reliable, secure, and scalable software.</p>
          <a className="button" href="/contact">Get in touch</a>
        </div>
      </section>

      <section className="section">
        <div className="container grid-3">
          <div className="card">
            <h3>Strategy & Roadmaps</h3>
            <p>Shape product vision, prioritize outcomes, and plan pragmatic delivery milestones.</p>
          </div>
          <div className="card">
            <h3>Architecture & Platforms</h3>
            <p>Design resilient systems with strong security, observability, and cost efficiency.</p>
          </div>
          <div className="card">
            <h3>Engineering Enablement</h3>
            <p>Improve teams via SDLC best practices, CI/CD, testing, and performance tuning.</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;


