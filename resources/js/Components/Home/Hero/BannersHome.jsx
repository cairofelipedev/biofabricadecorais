import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import style from './Banners.module.css';

export default function SimpleSlider() {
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

    const CustomPrevArrow = ({ onClick }) => (
        <div
            onClick={onClick}
            style={{
                ...arrowStyle,
                left: "40px",
                top: isMobile ? "70%" : "50%",
                width: isMobile ? "30px" : "50px",
                height: isMobile ? "30px" : "50px"
            }}
        >
            <IoIosArrowBack color="#602380" size={16} />
        </div>
    );

    const CustomNextArrow = ({ onClick }) => (
        <div
            onClick={onClick}
            style={{
                ...arrowStyle,
                right: "40px",
                top: isMobile ? "70%" : "50%",
                width: isMobile ? "30px" : "50px",
                height: isMobile ? "30px" : "50px"
            }}
        >
            <IoIosArrowForward color="#602380" size={16} />
        </div>
    );

    const arrowStyle = {
        background: "#fff",
        borderRadius: "50%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "absolute",
        transform: "translateY(-50%)",
        cursor: "pointer",
        zIndex: "1"
    };

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        prevArrow: <CustomPrevArrow />,
        nextArrow: <CustomNextArrow />
    };

    return (
        <div className={style.internalContainer}>
            <Slider {...settings} className="lg:mb-20 mb-5">
                <div className={`${style.internalBanner} relative h-[50vh]`}>
                    <img
                        src={`/banners/banner1.jpg`}
                        className="w-full h-full object-cover"
                        alt=""
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-white z-10">
                        <div className="text-center">
                            <h1 className="text-4xl font-bold">Loja BFC</h1>
                            <p className="mt-4 text-lg">
                                Você pode ajudar a Salvar os oceanos junto conosco
                                <br />
                                nessa jornada agora mesmo!
                            </p>
                        </div>
                    </div>
                </div>
                <div className={`${style.internalBanner} relative h-[50vh]`}>
                    <img
                        src={`/banners/banner2.jpg`}
                        className="w-full h-full object-cover"
                        alt=""
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-white z-10">
                        <div className="text-center">
                            <h1 className="text-4xl font-bold">Turismo Regenrativo</h1>
                            {/* <p className="mt-4 text-lg">Texto descritivo para o banner 2.</p> */}
                        </div>
                    </div>
                </div>
                <div className={`${style.internalBanner} relative h-[50vh]`}>
                    <img
                        src={`/banners/banner3.jpg`}
                        className="w-full h-full object-cover"
                        alt=""
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-white z-10">
                        <div className="text-center">
                            <h1 className="text-4xl font-bold">Produtos</h1>
                            {/* <p className="mt-4 text-lg">Texto descritivo para o banner 3.</p> */}
                        </div>
                    </div>
                </div>
            </Slider>
        </div>
    );
}
