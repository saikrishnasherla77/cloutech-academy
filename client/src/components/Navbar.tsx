import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
  return (
    <header className="navbar" role="banner">
      <div className="navbar__container">
        <Link to="/" className="navbar__brand" aria-label="Consultancy Services Home">
          Consultancy Services
        </Link>
        <nav className="navbar__nav" aria-label="Primary">
          <ul className="navbar__list">
            <li>
              <NavLink to="/" end className={({ isActive }) => isActive ? 'navbar__link is-active' : 'navbar__link'}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/services" className={({ isActive }) => isActive ? 'navbar__link is-active' : 'navbar__link'}>
                Services
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => isActive ? 'navbar__link is-active' : 'navbar__link'}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => isActive ? 'navbar__link is-active' : 'navbar__link'}>
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;


