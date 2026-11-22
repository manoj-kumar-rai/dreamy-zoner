
import React, { useState } from 'react';
import Carousel from 'react-bootstrap/Carousel';

const Hero = () => {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <Carousel activeIndex={index} onSelect={handleSelect}>

      <Carousel.Item>
        <img
          className="d-block w-100 hero-banner"
          src="/media/banners/B1.jpg"
          alt="First banner"
        />
        <Carousel.Caption>
          <h3>First Slide</h3>
          <p>Discover our latest collection.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100 hero-banner"
          src="/media/banners/B2.jpg"
          alt="Second banner"
        />
        <Carousel.Caption>
          <h3>Second Slide</h3>
          <p>Explore something special.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100 hero-banner"
          src="/media/banners/B3.jpg"
          alt="Third banner"
        />
        <Carousel.Caption>
          <h3>Third Slide</h3>
          <p>Shop your favourite products.</p>
        </Carousel.Caption>
      </Carousel.Item>

    </Carousel>
  );
};

export default Hero;
