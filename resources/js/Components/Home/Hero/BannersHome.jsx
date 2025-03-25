import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import style from './Banners.module.scss';
import { Link } from "@inertiajs/react";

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
                left: isMobile ? "5px" : "45px",
                top: isMobile ? "50%" : "50%",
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
                right: isMobile ? "5px" : "45px",
                top: isMobile ? "50%" : "50%",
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
        zIndex: "999"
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
                <div className={`${style.internalBanner} relative h-[80vh]`}>
                    <img
                        src={`/banners/banner1.jpg`}
                        className="w-full h-full object-cover"
                        alt=""
                        loading="lazy"
                    />
                    <div className="absolute inset-0 items-center justify-start text-white z-10">
                        <div className={style.middleText}>
                            <h1>Junte-se a nós em nossa missão de salvar os corais</h1>
                            <p className={style.description}>Ciência criativa e Sustentabilidade</p>
                            <a href="/quem-somos">
                                <p>Conheça a Biofábrica de Corais</p>
                                <div className={style.buttonArea}>
                                    <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black" />
                                    </svg>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
                <div className={`${style.internalBanner} relative h-[80vh]`}>
                    <img
                        src={`/banners/banner2.jpg`}
                        className="w-full h-full object-cover"
                        alt=""
                        loading="lazy"
                    />
                    <div className="absolute inset-0 items-center justify-start text-white z-10">
                        <div className={style.middleText}>
                            <h1>Junte-se a nós em nossa missão de salvar os corais</h1>
                            <p className={style.description}>Ciência criativa e Sustentabilidade</p>
                            <Link href="/quem-somos">
                                <p>Conheça a Biofábrica de Corais</p>
                                <div className={style.buttonArea}>
                                    <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black" />
                                    </svg>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </Slider>
        </div>
    );
}
