import React from 'react';
import { BsArrowLeftShort, BsArrowRightShort } from 'react-icons/bs';

import { SubHeading } from '../../components';
import { images } from '../../constants';
import './Gallery.css';

const instagramLink = 'https://www.instagram.com/restaurantleonis/';

const galleryImages = [
  images.gallery01,
  images.gallery02,
  images.gallery03,
  images.gallery04,
  images.gallery05,
  images.gallery06,
];

const Gallery = () => {
  const scrollRef = React.useRef(null);
  const scrollTimeout = React.useRef(null);

  // Postavljanje početne pozicije u sredinu dupliciranog niza
  React.useEffect(() => {
    const container = scrollRef.current;

    if (!container) {
      return undefined;
    }

    const cards = container.querySelectorAll('.app__gallery-images_card');

    if (cards.length < galleryImages.length * 3) {
      return undefined;
    }
    const setWidth = cards[galleryImages.length].offsetLeft - cards[0].offsetLeft;

    container.scrollLeft = setWidth;

    // Kada se dođe do ruba, pomičemo se za jedan cijeli niz
    const handleScroll = () => {
      clearTimeout(scrollTimeout.current);

      scrollTimeout.current = setTimeout(() => {
        const currentPosition = container.scrollLeft;

        const currentSetWidth = cards[galleryImages.length].offsetLeft - cards[0].offsetLeft;

        let newPosition = currentPosition;

        if (currentPosition < currentSetWidth) {
          newPosition = currentPosition + currentSetWidth;
        } else if (currentPosition >= currentSetWidth * 2) {
          newPosition = currentPosition - currentSetWidth;
        }

        if (newPosition !== currentPosition) {
          // Trenutačno premještanje bez vidljive animacije
          container.style.scrollBehavior = 'auto';
          container.scrollLeft = newPosition;

          requestAnimationFrame(() => {
            container.style.scrollBehavior = 'smooth';
          });
        }
      }, 150);
    };

    container.addEventListener('scroll', handleScroll);

    return () => {
      container.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout.current);
    };
  }, []);

  const scroll = (direction) => {
    const { current } = scrollRef;

    if (!current) return;

    const card = current.querySelector('.app__gallery-images_card');

    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;
    const cardStyle = window.getComputedStyle(card);
    const marginRight = parseFloat(cardStyle.marginRight) || 0;

    const scrollAmount = cardWidth + marginRight;

    current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <div className="app__gallery flex__center">
      <div className="app__gallery-content">
        <SubHeading title="Restaurant" />
        <h1 className="headtext__cormorant">Photo Gallery</h1>
        <p
          className="p__opensans"
          style={{ color: '#AAAAAA', marginTop: '2rem' }}
        >
          Capturing moments...
        </p>
        <button
          type="button"
          className="instagram__button"
          onClick={() => window.open(instagramLink, '_blank')}
        >
          Instagram
        </button>
      </div>

      <div className="app__gallery-images">
        <div className="app__gallery-images_container" ref={scrollRef}>
          {[...galleryImages, ...galleryImages, ...galleryImages].map(
            (image, index) => (
              <div
                className="app__gallery-images_card flex__center"
                key={`gallery_image-${index}`}
              >
                <img src={image} alt="gallery_image" />
              </div>
            ),
          )}
        </div>

        <div className="app__gallery-images_arrows">
          <BsArrowLeftShort
            className="gallery__arrow-icon"
            onClick={() => scroll('left')}
          />
          <BsArrowRightShort
            className="gallery__arrow-icon"
            onClick={() => scroll('right')}
          />
        </div>
      </div>
    </div>
  );
};

export default Gallery;
