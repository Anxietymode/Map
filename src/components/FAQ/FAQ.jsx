import React from 'react';
import './FAQ.css';

function FAQ() {
  return (
    <section id="faq" className="faq-main-block">
      <h2 className="faq-main-title">Frequently asked questions</h2>
      <p className="faq-main-subtitle">
        Enjoy direct chat integration to message back and forth with customers without your screen looking like a whiteboard.
      </p>

      <div className="faq-list-holder">
      
        <div className="faq-accordion-item">
          <div className="faq-accordion-trigger">
            <span className="faq-question-text">How easy is it to connect data sources to dashboard components?</span>
          </div>
          <div className="faq-accordion-body">
            <p>Very easy! You can link everything in just a couple of clicks.</p>
          </div>
        </div>

      
        <div className="faq-accordion-item">
          <div className="faq-accordion-trigger">
            <span className="faq-question-text">Is there a limit to the volume of information stored?</span>
          </div>
          <div className="faq-accordion-body">
            <p>No, our cloud storage automatically adjusts based on your tier.</p>
          </div>
        </div>

        
        <div className="faq-accordion-item">
          <div className="faq-accordion-trigger">
            <span className="faq-question-text">What custom integrations work directly out of the box?</span>
          </div>
          <div className="faq-accordion-body">
            <p>Most standard Webhooks, Slack, and generic REST APIs work instantly.</p>
          </div>
        </div>

      
        <div className="faq-accordion-item">
          <div className="faq-accordion-trigger">
            <span className="faq-question-text">How does automatic backup sync work over live rows?</span>
          </div>
          <div className="faq-accordion-body">
            <p>It schedules minor database shadow updates without freezing user pools.</p>
          </div>
        </div>

        
        <div className="faq-accordion-item">
          <div className="faq-accordion-trigger">
            <span className="faq-question-text">Should I separate backend structures or build inside apps?</span>
          </div>
          <div className="faq-accordion-body">
            <p>We support both structures, so you can host wherever fits your setup.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;