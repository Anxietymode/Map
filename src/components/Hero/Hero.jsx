import React from 'react';
import { HeroImages } from '../../components/Header/java'; 
import './Hero.css';

function Hero() {
  return (
    <section className="hero-section">
      <h1 className="hero-main-title">It's time to take a break</h1>
      <p className="hero-sub-title">Build your next website visually with code things you actually mean</p>
      
      <div className="hero-search-bar">
        {}
        <input className='search-input' placeholder='set your email'/> 
        <button className="search-btn">Start Now</button>
      </div>

      <div className="hero-image-wrapper">
        {HeroImages.map((imgPath, index) => {
          return (
            <img 
              key={index}
              src={imgPath} 
              alt="Main Team Hero" 
              className="hero-img-element" 
            />
          );
        })}
      </div>
    </section>
  );
}

export default Hero;