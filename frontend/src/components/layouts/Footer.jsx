// Page footer.
import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">Trackspenses</p>
          <p className="footer-tagline">Your guide to financial freedom</p>
        </div>

        <nav className="footer-links" aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/aboutus">About Us</Link>
          <Link to="/contactus">Contact Us</Link>
        </nav>

        {/* Social icons, for the design only (academic project) */}
        <div className="footer-social" aria-hidden="true">
          <FaFacebook />
          <FaInstagram />
          <FaTwitter />
        </div>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} Trackspenses</p>
    </footer>
  );
}
