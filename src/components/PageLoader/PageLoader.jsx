import React from 'react';
import './PageLoader.css';
import images from '../../constants/images';

const PageLoader = () => (
  <div className="page-loader">
    <img src={images.logoLion} alt="Restaurant Logo" />
  </div>
);

export default PageLoader;
