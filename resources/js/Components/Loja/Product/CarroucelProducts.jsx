import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const CarroucelProducts = ({ images }) => {
  const settings = {
    speed: 500,
    infinite: true,
    slidesToShow: 2,
    slidesToScroll: 1,
    vertical: true,
    arrows: false, // Remove as setas
    verticalSwiping: true, // Permite o deslizamento vertical
  };

  console.log('Received images:', images);

  return (
    <div>
      <Slider {...settings}>
        {images && images.length > 0 ? (
          images.map((image, index) => (
            <div key={index}>
              <img src={`/uploads/${image}`} alt={image.alt} className="w-full h-full object-cover rounded" />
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
