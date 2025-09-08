import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__container">
        <p className="footer__text">© {year} Consultancy Services. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;




