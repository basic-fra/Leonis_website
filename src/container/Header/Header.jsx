import React from 'react';

import { SubHeading } from '../../components';
import { images } from '../../constants';
import './Header.css';

const Header = () => (
  <div className="app__header app__wrapper section__padding" id="home">
    <div className="app__wrapper_info">
      <SubHeading title="Chase the new flavour" />
      <h1 className="app__header-h1">The Key To Fine Dining</h1>
      <p className="p__opensans" style={{ margin: '2rem 0' }}>Located in the heart of Split, Leonis Restaurant & Rooms combines the charm of Dalmatian hospitality with the warmth of Mediterranean living. Inspired by a passion for food, quality ingredients and unforgettable moments, we invite you to experience something truly special in the heart of Split. </p>
      <button type="button" className="custom__button"><a href="#menu">Explore Menu</a></button>
    </div>

    <div className="app__wrapper_img">
      <img src={images.scampiBlue} alt="header_img" />
    </div>
  </div>
);

export default Header;
