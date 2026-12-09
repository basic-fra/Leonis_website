
import React from 'react';
import { BsFillPlayFill, BsPauseFill } from 'react-icons/bs';
import mealPoster from '../../assets/mealPoster.png';
import { meal } from '../../constants';
import './Intro.css';

const Intro = () => {
  const [playVideo, setPlayVideo] = React.useState(false);
  const vidRef = React.useRef(null);

  const handleVideo = async () => {
    if (playVideo) {
      vidRef.current.pause();
    } else {
      try {
        await vidRef.current.play();
      } catch {
        setPlayVideo(false);
      }
    }
  };

  return (
    <div className="app__video">
      <video
        ref={vidRef}
        src={meal}
        poster={mealPoster}
        loop
        controls={false}
        muted
        playsInline
        preload="metadata"
        onPlay={() => setPlayVideo(true)}
        onPause={() => setPlayVideo(false)}
      />

      <div
        className={`app__video-overlay flex__center ${
          playVideo ? 'playing' : ''
        }`}
      >
        <div
          className="app__video-overlay_circle flex__center"
          onClick={handleVideo}
        >
          {playVideo ? (
            <BsPauseFill color="#fff" fontSize={30} />
          ) : (
            <BsFillPlayFill color="#fff" fontSize={30} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Intro;

// import React from 'react';
// import { BsFillPlayFill, BsPauseFill } from 'react-icons/bs';

// import { meal } from '../../constants';
// import './Intro.css';

// const Intro = () => {
//   const [playVideo, setPlayVideo] = React.useState(false);
//   const vidRef = React.useRef();

//   return (
//     <div className="app__video">
//       <video
//         ref={vidRef}
//         src={meal}
//         type="video/mp4"
//         loop
//         controls={false}
//         muted
//       />
//       <div className="app__video-overlay flex__center">
//         <div
//           className="app__video-overlay_circle flex__center"
//           onClick={() => {
//             setPlayVideo(!playVideo);
//             if (playVideo) {
//               vidRef.current.pause();
//             } else {
//               vidRef.current.play();
//             }
//           }}
//         >
//           {playVideo ? (
//             <BsPauseFill color="#fff" fontSize={30} />
//           ) : (
//             <BsFillPlayFill color="#fff" fontSize={30} />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Intro;
