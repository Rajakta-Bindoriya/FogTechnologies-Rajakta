import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-info">
        <i className="fas fa-star"></i>
        <p>High Quality</p>
      </div>
      <div className="footer-info">
        <i className="fas fa-shield-alt"></i>
        <p>Warranty Protection</p>
      </div>
      <div className="footer-info">
        <i className="fas fa-shipping-fast"></i>
        <p>Free Shipping</p>
      </div>
      <div className="footer-info">
        <i className="fas fa-headset"></i>
        <p>24/7 Support</p>
      </div>
    </footer>
  );
};

export default Footer;