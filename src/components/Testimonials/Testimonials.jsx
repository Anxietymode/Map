import React from 'react';
import { TestimonialsAvatars } from '../Header/java'; 
import './Testimonials.css';

function Testimonials() {
  return (
    <section className="testimonials-block">
      <h2 className="testimonials-main-heading">What other users say</h2>
      
      <div className="testimonials-loop-area">
     
        <div className="user-feedback-card">
          <h3 className="user-feedback-title">Pleasant layout design</h3>
          <p className="user-feedback-text">
            "Ultrices pharetra massa massa ultricies mi quis hendrerit dolor. Aliquam id diam maecenas ultricies mi eget mauris. Volutpat commodo sed egestas egestas."
          </p>
          
          <div className="user-feedback-profile">
           
            <img 
              src={TestimonialsAvatars[0]} 
              alt="Albert Joe" 
              className="user-feedback-avatar" 
            />
            <div className="user-feedback-info">
              <span className="profile-name">Albert Joe</span>
              <span className="profile-position">UI Designer</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;