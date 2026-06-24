import React from 'react';
import './App.css';


import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Features from './components/Features/Features';
import Stories from './components/Stories/Stories';
import Testimonials from './components/Testimonials/Testimonials';
import Tools from './components/Tools/Tools';
import FAQ from './components/FAQ/FAQ';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div className="app-container">
      <Header />
      <Hero />
      <Features />
      <Stories />
      <Testimonials />
      <Tools />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;