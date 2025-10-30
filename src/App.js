import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import NewsletterSignup from './components/NewsletterSignup';


import './App.css';

const App = () => {
  return (
    <div>
      <Navbar/>
      <main className="app-container">
        <Hero/>
        <NewsletterSignup/>
      </main>
    </div>
  );
};

export default App;
