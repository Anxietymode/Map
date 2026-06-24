import React from 'react';
import { StoriesList } from "../../components/Header/java"
import './Stories.css';

function Stories() {
  return (
    <section id="stories" className="stories-section">
      <h2 className="stories-main-title">Stories from our users</h2>
      <p className="stories-sub-title">Enjoy amazing updates from people around the globe</p>

      <div className="stories-carousel-container">
        <button className="carousel-btn">‹</button>

        <div className="stories-cards-flex">
          {StoriesList.map((item, index) => {
            return (
              <div className="story-card-item" key={index}>
                <div className="story-card-img-holder">
                  <img src={item.img} alt={item.title} className="story-card-picture" />
                </div>
                <div className="story-card-content">
                  <h4>{item.title}</h4>
                  <p>By {item.author}</p>
                </div>
              </div>
            );
          })}
        </div>

        <button className="carousel-btn">›</button>
      </div>
    </section>
  );
}

export default Stories;