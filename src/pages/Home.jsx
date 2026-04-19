import React, { useState, useEffect } from 'react';

const Home = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const slides = ["agri1.jpg", "agri2.jpg", "agri3.jpg", "agri4.jpg", "agri5.jpg"];

  useEffect(() => {
    const timer = setTimeout(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearTimeout(timer);
  }, [slideIndex]);

  return (
    <div>
      <div className="slideshow-container">
        {slides.map((img, index) => (
          <div
            key={index}
            className="slide fade"
            style={{ display: index === slideIndex ? 'block' : 'none' }}
          >
            <img src={`/img/${img}`} alt={`Agri Image ${index + 1}`} />
          </div>
        ))}
      </div>

      <div className="dots-container" style={{ textAlign: "center" }}>
        {slides.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === slideIndex ? 'active' : ''}`}
            onClick={() => setSlideIndex(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Home;
