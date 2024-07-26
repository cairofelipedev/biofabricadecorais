import React from 'react';
import Slider from 'react-slick';

const Swiper = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1
  };

  const images = [
    "https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/Biofabrica-na-imprensa-11-300x167.jpg.webp",
    "https://biofabricadecorais.com/wp-content/uploads/2022/04/Prancheta-1.svg",
    "https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/Biofabrica-na-imprensa-3-300x167.jpg.webp",
    "https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/Biofabrica-na-imprensa-13-300x167.jpg.webp",
    "https://biofabricadecorais.com/wp-content/uploads/2022/04/Prancheta-7.svg",
    "https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/Biofabrica-na-imprensa-4-300x167.png.webp",
    "https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/Biofabrica-na-imprensa-3-300x167.png.webp",
    "https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/Biofabrica-na-imprensa-2-300x167.png.webp",
    "https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/Biofabrica-na-imprensa-5-300x167.jpg.webp",
    
  ];

  return (
    <div>
      <Slider {...settings}>
        {images.map((image, index) => (
          <div key={index}>
            <img src={image} alt={`Slide ${index + 1}`} />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Swiper;
