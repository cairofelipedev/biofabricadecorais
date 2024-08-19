import React from 'react';
import { FaDivide } from 'react-icons/fa';
import Slider from 'react-slick';

const Swiper = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1
    };


    return (
        <div className="bg-bfcblue">
            <Slider {...settings}>
                <div>
                    <div>
                        <h1>Teste</h1>
                    </div>
                </div>
                <div>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/Biofabrica-na-imprensa-11-300x167.jpg.webp" />
                </div>
                <div>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/Biofabrica-na-imprensa-11-300x167.jpg.webp" />
                </div>
                <div>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/Biofabrica-na-imprensa-11-300x167.jpg.webp" />
                </div>
                <div>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/Biofabrica-na-imprensa-11-300x167.jpg.webp" />
                </div>
            </Slider>
        </div>
    );
};

export default Swiper;
