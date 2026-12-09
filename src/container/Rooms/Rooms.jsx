import React, { useRef } from 'react';
import { BsArrowLeftShort, BsArrowRightShort } from 'react-icons/bs';

import { SubHeading } from '../../components';
import { images } from '../../constants';
import './Rooms.css';

const bookingLink = 'https://www.booking.com/hotel/hr/leonis-rooms.hr.html?aid=318615&label=New_Croatian_HR_HR_27026355865-Bqnzb80wG20arfKxAhJkmQS821375237922%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwl-140566009465%3Alp9210790%3Ali1007619%3Adec%3Adm&sid=4c9f3f3f7ae9bf185daf90f99feb1003&dest_id=-96492&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1796224538&srpvid=de836c8ac80ba6e77351171441f9877a&type=total&ucfs=1';

const reviews = [
  {
    name: 'Henry',
    country: 'United Kingdom',
    flag: 'https://t-cf.bstatic.com/design-assets/assets/v3.202.0/images-flags/Gb.png',
    text: 'Leonis Rooms were located within the walls of Diocletian’s Palace, in a place full of history. The room was comfortable, modern and spacious, and there was a lovely restaurant next to the accommodation.',
  },
  {
    name: 'Mario',
    country: 'Croatia',
    flag: 'https://t-cf.bstatic.com/design-assets/assets/v3.202.0/images-flags/Hr.png',
    text: 'Excellent location, extremely comfortable and quiet modern room in an old building! The room was a good size, and the windows kept out the noise from the street and the restaurant below. The staff were friendly and helpful; we really enjoyed our stay...',
  },
  {
    name: 'Ficinus',
    country: 'Australia',
    flag: 'https://t-cf.bstatic.com/design-assets/assets/v3.202.0/images-flags/Au.png',
    text: 'Exceptionally clean, spacious room and a perfect location in the Old Town.',
  },
  {
    name: 'Natali Mandić',
    country: 'Croatia',
    flag: 'https://t-cf.bstatic.com/design-assets/assets/v3.202.0/images-flags/Hr.png',
    text: 'I have never had better fish specialties and wines anywhere. All praise, the best restaurant',
  },
  // Ovdje možeš dodavati četvrtu i petu recenziju
];

const ReviewCard = ({ review }) => (
  <div className="app__laurels_awards-card">
    <div className="app__laurels_awards-card_content">
      <div className="review_header">
        <p className="p__cormorant review_name">{review.name}</p>

        <div className="review_country">
          <img src={review.flag} alt={review.country} />
          <span>{review.country}</span>
        </div>
      </div>

      <p className="p__opensans review_text">
        “{review.text}”
      </p>
    </div>
  </div>
);

const Laurels = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const cards = container.querySelectorAll('.app__laurels_awards-card');

      if (cards.length > 0) {
        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = parseFloat(window.getComputedStyle(container).gap) || 0;
        const step = cardWidth + gap;

        const currentPosition = container.scrollLeft;
        const currentIndex = Math.round(currentPosition / step);

        const maxIndex = cards.length - 1;

        const nextIndex = direction === 'right'
          ? Math.min(currentIndex + 1, maxIndex)
          : Math.max(currentIndex - 1, 0);

        container.scrollTo({
          left: nextIndex * step,
          behavior: 'smooth',
        });
      }
    }
  };

  return (
    <div className="app__bg app__wrapper section__padding" id="rooms">

      <div className="app__wrapper_info">
        <SubHeading title="Guest experiences" />
        <h1 className="headtext__cormorant">What Our Guests Say</h1>

        <div className="app__laurels_slider-wrapper">

          <div
            className="app__laurels_awards"
            ref={scrollRef}
          >
            {reviews.map((review) => (
              <ReviewCard review={review} key={review.name} />
            ))}
          </div>

          <div className="app__laurels_arrows">
            <BsArrowLeftShort
              className="laurels__arrow-icon"
              onClick={() => scroll('left')}
            />

            <BsArrowRightShort
              className="laurels__arrow-icon"
              onClick={() => scroll('right')}
            />
          </div>

        </div>
      </div>

      <div className="rooms_wrapper">
        <img src={images.room} alt="room_img" />
        <button type="button" className="booking__button" onClick={() => window.open(bookingLink, '_blank')}>Booking.com</button>
      </div>

    </div>
  );
};

export default Laurels;
