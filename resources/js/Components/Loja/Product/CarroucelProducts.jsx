import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const CarroucelProducts = ({ images }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 767);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const settings = {
    speed: 500,
    infinite: true,
    slidesToShow: 2.5,
    slidesToScroll: 1,
    arrows: false,
    vertical: !isMobile,
    verticalSwiping: !isMobile,
  };

  console.log('Received images:', images);

  return (
    <div>
      <Slider {...settings}>
        {images && images.length > 0 ? (
          images.map((image, index) => (
            <div key={index} className="z-0">
              <img src={`/uploads/${image}`} alt={image.alt} className="w-full h-full object-cover rounded-xl" />
            </div>
          ))
        ) : (
          <p>Nenhuma imagem disponível</p>
        )}
      </Slider>
    </div>
  );
};

export default CarroucelProducts;
