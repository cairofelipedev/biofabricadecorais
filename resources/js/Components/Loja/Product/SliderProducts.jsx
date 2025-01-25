import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const SliderProducts = ({ images }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 767);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const settings = {
    speed: 500,
    infinite: true,
    slidesToShow: 3, // Mostra 3 imagens horizontais
    slidesToScroll: 1,
    arrows: false,
    vertical: false, // Força o layout horizontal
    verticalSwiping: false, // Desativa o swipe vertical
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1.5, // Em telas menores, exibe 1.5 imagens
          slidesToScroll: 1,
        },
      },
    ],
  };

  console.log('Received images:', images);

  return (
    <div>
      <Slider {...settings}>
        {images && images.length > 0 ? (
          images.map((image, index) => (
            <div key={index} className="z-0 px-2"> {/* Adicionando padding entre os slides */}
              <img
                src={`/uploads/${image}`}
                alt={image.alt || `Image ${index + 1}`}
                className="w-full h-auto object-cover rounded-xl"
              />
            </div>
          ))
        ) : (
          <p>Nenhuma imagem disponível</p>
        )}
      </Slider>
    </div>
  );
};

export default SliderProducts;
