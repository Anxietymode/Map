import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="site-footer-block">
      <div className="footer-columns-row">
        
       
        <div className="footer-single-col">
          <h5 className="footer-col-title">Categories</h5>
          <ul className="footer-col-ul">
            <li><a href="#design" className="footer-a-link">Design</a></li>
            <li><a href="#development" className="footer-a-link">Development</a></li>
            <li><a href="#marketing" className="footer-a-link">Marketing</a></li>
            <li><a href="#business" className="footer-a-link">Business</a></li>
          </ul>
        </div>

        
        <div className="footer-single-col">
          <h5 className="footer-col-title">Product</h5>
          <ul className="footer-col-ul">
            <li><a href="#features" className="footer-a-link">Features</a></li>
            <li><a href="#pricing" className="footer-a-link">Pricing</a></li>
            <li><a href="#integrations" className="footer-a-link">Integrations</a></li>
            <li><a href="#updates" className="footer-a-link">Updates</a></li>
          </ul>
        </div>

       
        <div className="footer-single-col">
          <h5 className="footer-col-title">Solutions</h5>
          <ul className="footer-col-ul">
            <li><a href="#finance" className="footer-a-link">Finance</a></li>
            <li><a href="#education" className="footer-a-link">Education</a></li>
            <li><a href="#enterprise" className="footer-a-link">Enterprise</a></li>
            <li><a href="#startups" className="footer-a-link">Startups</a></li>
          </ul>
        </div>

        
        <div className="footer-single-col">
          <h5 className="footer-col-title">Resources</h5>
          <ul className="footer-col-ul">
            <li><a href="#documentation" className="footer-a-link">Documentation</a></li>
            <li><a href="#guides" className="footer-a-link">Guides</a></li>
            <li><a href="#support" className="footer-a-link">Support</a></li>
            <li><a href="#api-status" className="footer-a-link">API Status</a></li>
          </ul>
        </div>

     
        <div className="footer-single-col">
          <h5 className="footer-col-title">Support</h5>
          <ul className="footer-col-ul">
            <li><a href="#contact" className="footer-a-link">Contact Us</a></li>
            <li><a href="#status" className="footer-a-link">Status</a></li>
            <li><a href="#faq" className="footer-a-link">FAQ</a></li>
            <li><a href="#help" className="footer-a-link">Help Center</a></li>
          </ul>
        </div>

       
        <div className="footer-single-col">
          <h5 className="footer-col-title">Company</h5>
          <ul className="footer-col-ul">
            <li><a href="#about" className="footer-a-link">About Us</a></li>
            <li><a href="#careers" className="footer-a-link">Careers</a></li>
            <li><a href="#press" className="footer-a-link">Press</a></li>
            <li><a href="#partners" className="footer-a-link">Partners</a></li>
          </ul>
        </div>

      </div>

      
    </footer>
  );
}

export default Footer;