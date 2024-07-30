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
    "https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/09/cientista_home_2-1022x1024.png.webp",
    "https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/09/cientista_home_2-1022x1024.png.webp",
    "https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/09/cientista_home_2-1022x1024.png.webp",
    "https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/09/cientista_home_2-1022x1024.png.webp",
    "https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/09/cientista_home_2-1022x1024.png.webp",
    "https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/09/cientista_home_2-1022x1024.png.webp",
    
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
