import React from 'react';
import { BsArrowLeftShort, BsArrowRightShort } from 'react-icons/bs';

import { SubHeading } from '../../components';
import { images } from '../../constants';
import './Gallery.css';

const instagramLink = 'https://www.instagram.com/restaurantleonis/';

const Gallery = () => {
  const scrollRef = React.useRef(null);

  // const scroll = (direction) => {
  //   const { current } = scrollRef;

  //   if (direction === 'left') {
  //     current.scrollLeft -= 300;
  //   } else {
  //     current.scrollLeft += 300;
  //   }
  // };

  const scroll = (direction) => {
    const { current } = scrollRef;

    if (current) {
      const card = current.querySelector('.app__gallery-images_card');

      if (!card) return;

      const cardWidth = card.getBoundingClientRect().width;
      const cardStyle = window.getComputedStyle(card);
      const marginRight = parseFloat(cardStyle.marginRight) || 0;

      current.scrollBy({
        left: direction === 'left'
          ? -(cardWidth + marginRight)
          : cardWidth + marginRight,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="app__gallery flex__center">
      <div className="app__gallery-content">
        <SubHeading title="Restaurant" />
        <h1 className="headtext__cormorant">Photo Gallery</h1>
        <p className="p__opensans" style={{ color: '#AAAAAA', marginTop: '2rem' }}>Capturing moments...</p>
        <button type="button" className="instagram__button" onClick={() => window.open(instagramLink, '_blank')}>Instagram</button>
      </div>
      <div className="app__gallery-images">
        <div className="app__gallery-images_container" ref={scrollRef}>
          {[images.gallery01, images.gallery02, images.gallery03, images.gallery04, images.gallery05, images.gallery06].map((image, index) => (
            <div className="app__gallery-images_card flex__center" key={`gallery_image-${index + 1}`}>
              <img src={image} alt="gallery_image" />
            </div>
          ))}
        </div>
        <div className="app__gallery-images_arrows">
          <BsArrowLeftShort className="gallery__arrow-icon" onClick={() => scroll('left')} />
          <BsArrowRightShort className="gallery__arrow-icon" onClick={() => scroll('right')} />
        </div>
      </div>
    </div>
  );
};

export default Gallery;
