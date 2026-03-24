import React from 'react';
import { FaTwitter, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
import "./App.css";

const PknLogo = () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="8" fill="#34D399"/>
        <path d="M12 28V12H18.4C20.55 12 22.1667 12.5833 23.25 13.75C24.3333 14.9167 24.875 16.5 24.875 18.5C24.875 20.5 24.3333 22.0833 23.25 23.25C22.1667 24.4167 20.55 25 18.4 25H15.5V28H12ZM15.5 22H18.125C19.25 22 20.0833 21.6667 20.625 21C21.1667 20.3333 21.4375 19.5 21.4375 18.5C21.4375 17.5 21.1667 16.6667 20.625 16C20.0833 15.3333 19.25 15 18.125 15H15.5V22Z" fill="#0A2540"/>
    </svg>
);

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-column logo-column">
            <div className="logo">
                <PknLogo />
                <span>PKN Link Networks</span>
            </div>
            <p>Tagline Bolt Link Networks</p>
          </div>
          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#services">Services</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Contact Info</h3>
            <p>bangalore</p>
            <p>email:pk2635640@gmail.com</p>
            <p>mobile: 7997234394</p>
            <p>pk2635640@gmail.com</p>
          </div>
          <div className="footer-column">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <a href="https://twitter.com"><FaTwitter /></a>
              <a href="https://facebook.com"><FaFacebookF /></a>
              <a href="https://linkedin.com"><FaLinkedinIn /></a>
            </div>
          </div>
        </div>
        <div className="copyright">
          <p>Copyrigh: Gnk Networe olane therting consight of in the Bopland Nesss 2021</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;