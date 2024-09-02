import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import style from './TimeLine.module.css';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

export function CardCarrosel({ text, date, img, alt }) {
    return (
        <article className={`${style.card} bg-white mx-5`}>
            <img src={img} alt={alt} />
            <div className={style.areaInformation}>
                <h1 className={style.date}>{date}</h1>
                <p className={style.text}>{text}</p>
            </div>
        </article>
    );
}

export default function CarroselDepoimentos() {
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

    // Componente para a seta esquerda
    const CustomPrevArrow = ({ onClick }) => (
        <div
            onClick={onClick}
            style={{
                ...arrowStyle,
                left: isMobile ? "10px" : "-40px",
                top: isMobile ? "70%" : "50%",
                width: isMobile ? "30px" : "50px",
                height: isMobile ? "30px" : "50px"
            }}
        >
            <IoIosArrowBack color={isMobile ? `#fff` : `#1e3a8a`} size={16} />
        </div>
    );

    // Componente para a seta direita
    const CustomNextArrow = ({ onClick }) => (
        <div
            onClick={onClick}
            style={{
                ...arrowStyle,
                right: isMobile ? "10px" : "-40px",
                top: isMobile ? "70%" : "50%",
                width: isMobile ? "30px" : "50px",
                height: isMobile ? "30px" : "50px"
            }}
        >
            <IoIosArrowForward color={isMobile ? `#fff` : `#1e3a8a`} size={16} />
        </div>
    );

    // Estilos das setas
    const arrowStyle = {
        background: isMobile ? "#1e3a8a" : "#fff",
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
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: isMobile ? 1 : 3,
        slidesToScroll: 1,
        prevArrow: <CustomPrevArrow />,
        nextArrow: <CustomNextArrow />
    };



    return (
        <section className={style.macroContainer}>
            <h1 className={style.titleSection}>Linha Do Tempo</h1>
            <div className="mx-auto max-w-screen-xl">
                <Slider {...settings}>
                    <div>
                        <CardCarrosel
                            date={'2016'}
                            text={'O Inicio de tudo'}
                            img={'https://coralgardeners.org/cdn/shop/files/6.jpg?v=1717768456&width=1000'}
                            alt={'Imagem'}
                        />
                    </div>
                    <div>
                        <CardCarrosel
                            date={'2017'}
                            text={'O Inicio de tudo'}
                            img={'https://coralgardeners.org/cdn/shop/files/4_612c940f-7cb7-4ca5-8a02-7549314c7703.jpg?v=1717768456&width=1000'}
                            alt={'Imagem'}
                        />
                    </div>
                    <div>
                        <CardCarrosel
                            date={'2018'}
                            text={'O Inicio de tudo'}
                            img={'https://coralgardeners.org/cdn/shop/files/10.jpg?v=1717768695&width=1000'}
                            alt={'Imagem'}
                        />
                    </div>
                    <div>
                        <CardCarrosel
                            date={'2019'}
                            text={'O Inicio de tudo'}
                            img={'https://coralgardeners.org/cdn/shop/files/8.jpg?v=1717768695&width=1000'}
                            alt={'Imagem'}
                        />
                    </div>
                    <div>
                        <CardCarrosel
                            date={'2020'}
                            text={'O Inicio de tudo'}
                            img={'https://coralgardeners.org/cdn/shop/files/1698338146163_7qu90mmc_7ceb7d01-fd39-4944-9219-6a2d51505ecd.jpg?v=1725069240&width=600'}
                            alt={'Imagem'}
                        />
                    </div>
                </Slider>
            </div>
        </section>
    );
}
