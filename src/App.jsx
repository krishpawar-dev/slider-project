import React from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import "./App.css";

const images = [
  "https://i.pinimg.com/736x/23/a9/85/23a985754d4a09bc765673ee20113c9b.jpg",

  "https://i.pinimg.com/originals/f9/96/b7/f996b7f297079075c7b9940624515160.jpg",

  "https://i.pinimg.com/1200x/41/da/b4/41dab4f6ec7160afd52943b272fa7e38.jpg",

  "https://i.pinimg.com/736x/f0/c4/e0/f0c4e0d1aa16d26bb5b44be8680e5907.jpg",
];

export default function App() {
  const [details, setDetails] = React.useState(null);

  const [sliderRef] = useKeenSlider({
    loop: true,

    detailsChanged(slider) {
      setDetails(slider.track.details);
    },

    initial: 1,
  });

  function scaleStyle(idx) {
    if (!details) return {};

    const slide = details.slides[idx];

    const scaleSize = 0.7;

    const scale = 1 - (scaleSize - scaleSize * slide.portion);

    return {
      transform: `scale(${scale})`,
      WebkitTransform: `scale(${scale})`,
      transition: "transform 0.5s",
    };
  }

  return (
    <div className="main">
      <div ref={sliderRef} className="keen-slider zoom-out">
        {images.map((src, idx) => (
          <div
            key={idx}
            className="keen-slider__slide zoom-out__slide"
          >
            <div style={scaleStyle(idx)}>
              <img src={src} alt={`slide-${idx}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}