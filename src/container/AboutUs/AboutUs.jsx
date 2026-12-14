import React from 'react';

import { images } from '../../constants';
import './AboutUs.css';

const AboutUs = () => (
  <div className="app__aboutus app__bg flex__center section__padding" id="about">
    <div className="app__aboutus-content flex__center">
      <div className="app__aboutus-content_about">
        <h1 className="headtext__cormorant">About Us</h1>
        <img src={images.spoon} alt="about_spoon" className="spoon__img" />
        <p className="p__opensans">Leonis Restaurant & Rooms is a place where Mediterranean charm meets the authentic spirit of Split. We bring together traditional Dalmatian flavours, warm hospitality, and comfortable accommodation to create a memorable experience for every guest.</p>
        <img src={images.aboutUs} alt="about_us" className="aboutus__image" />
      </div>

      <div className="app__aboutus-content_knife flex__center">
        <img src={images.knife} alt="about_knife" />
      </div>

      <div className="app__aboutus-content_history">
        <h1 className="headtext__cormorant">Our History</h1>
        <img src={images.spoon} alt="about_spoon" className="spoon__img" />
        <p className="p__opensans" style={{ marginTop: '2.8rem', marginBottom: '2.8rem' }}>Inspired by Split’s centuries-old maritime heritage and rich Mediterranean traditions, Leonis reflects the city’s deep connection to the sea, culture, and gastronomy. Our story celebrates the timeless Dalmatian way of life.</p>
        <img src={images.ourHistory} alt="about_us" className="aboutus__image" />
      </div>
    </div>
  </div>
);

export default AboutUs;
