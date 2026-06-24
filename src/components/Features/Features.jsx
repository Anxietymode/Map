import React from 'react';
import { FeaturesImages } from "../../components/Header/java"
import './Features.css';

function Features() {
  return (
    <section id="features" className="features-section">
      <h2 className="features-main-heading">Get better everyday</h2>
      <p className="features-sub-heading">
        Enjoy direct chat integration to message back and forth with customers without your screen looking like a whiteboard.
      </p>
      <button className="features-action-btn">Start Now</button>

      <div className="features-image-wrapper">
        {FeaturesImages.map((imgPath, index) => {
          return (
            <img
              key={index}
              src={imgPath}
              alt="Features Dashboard Mockup"
              className="features-img-element"
            />
          );
        })}
      </div>
    </section>
  );
}

export default Features;