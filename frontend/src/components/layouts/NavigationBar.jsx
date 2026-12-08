// Top navigation. On small screens the links are hidden behind a menu button.
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiGrid, FiMenu, FiShield, FiX } from 'react-icons/fi';
import logo from '../../assets/logo.jpeg';
import { getSession } from '../../utils';

const links = [
  { to: '/', label: 'Home' },
  { to: '/aboutus', label: 'About Us' },
  { to: '/contactus', label: 'Contact Us' },
];

export default function NavigationBar() {
  const [isOpen, setIsOpen] = useState(false);
  const { isLoggedIn, isAdmin } = getSession();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">
          <img src={logo} alt="Trackspenses home" />
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          aria-expanded={isOpen}
          aria-label="Menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>

        <nav className={`navbar-menu ${isOpen ? 'is-open' : ''}`}>
          <div className="navbar-links">
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to} end className="navbar-link">
                {label}
              </NavLink>
            ))}
          </div>

          <div className="navbar-actions">
            {isAdmin && (
              <NavLink to="/admindashboardpage" className="navbar-link">
                <FiShield /> Admin
              </NavLink>
            )}
            {isLoggedIn ? (
              <Link to="/profilemenupage" className="btn btn-accent btn-small">
                <FiGrid /> Dashboard
              </Link>
            ) : (
              <>
                <NavLink to="/signin" className="navbar-link">
                  Log In
                </NavLink>
                <Link to="/signup" className="btn btn-accent btn-small">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
