import React from 'react';
import Button from '@mui/material/Button';
import topFoldImage from '../assets/images/phone.png';
import brand1 from '../assets/images/brand1.png';
import brand2 from '../assets/images/brand2.png';
import brand3 from '../assets/images/brand3.png';
import brand4 from '../assets/images/brand4.png';
import brand5 from '../assets/images/brand5.png';
import './Hero.css';

const Hero=()=>{
  return(
    <section className="hero">
      <div className="hero-content">
        <h1 className="headline">
          AI Smart Agent<br/>Project Management<br/>Analyser
        </h1>
        <p className="sub">
          Manage projects and build your ultimate AI agent workforce with precision and ease.
        </p>

        <div className="cta-row">
          <Button className="btn-pill btn-primary" variant="contained">
            Get Started — It's Free
          </Button>
          <Button className="btn-pill btn-glass" variant="outlined">
            Download — Mobile App
          </Button>
        </div>
      </div>

      <div className="hero-art" role="img" aria-label="hero visual">
        <img src={topFoldImage} alt="Hero visual"/>
      </div>

      <div className="brand-row" aria-hidden="false">
        <img src={brand1} alt="brand 1"/>
        <img src={brand2} alt="brand 2"/>
        <img src={brand3} alt="brand 3"/>
        <img src={brand4} alt="brand 4"/>
        <img src={brand5} alt="brand 5"/>
      </div>

      <div className="footer-space"/>
    </section>
  );
};

export default Hero;
