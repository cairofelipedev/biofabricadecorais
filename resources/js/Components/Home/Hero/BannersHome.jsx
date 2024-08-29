import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import style from './Banners.module.css';

export default function SimpleSlider() {
    const [isMobile, setIsMobile] = useState(false);
    // const [banners, setBanners] = useState([]);
    // const [loading, setLoading] = useState(true);

    // Verifica o tamanho da tela e define isMobile conforme necessário
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 767);
        };

        // Define o estado inicial ao montar o componente
        handleResize();

        // Adiciona um listener para mudanças de tamanho de janela
        window.addEventListener("resize", handleResize);

        // Remove o listener ao desmontar o componente
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    // Busca os banners da API
    // useEffect(() => {
    //     const fetchBanners = async () => {
    //         try {
    //             const response = await axios.get('/api/banners');
    //             setBanners(response.data);
    //             setLoading(false);
    //         } catch (error) {
    //             console.error('Erro ao buscar banners:', error);
    //             setLoading(false);
    //         }
    //     };

    //     fetchBanners();
    // }, []);

    // Componente para a seta esquerda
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

    // Componente para a seta direita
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

    // Estilos das setas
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

    // Configuração do slider
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        prevArrow: <CustomPrevArrow />,
        nextArrow: <CustomNextArrow />
    };

    // if (loading) {
    //     return <div>Carregando...</div>;
    // }

    return (
        <section className={style.container}>
            {/* Scroll Animation */}
            <div className={style.scrollAnimation}>
                <span className={style.iconScroll}>
                    <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_3_209)">
                            <path d="M5.12045 9.62219C5.39468 9.89642 5.84003 9.89642 6.11426 9.62219L9.62441 6.11205C9.89864 5.83781 9.89864 5.39246 9.62441 5.11823C9.35017 4.844 8.90483 4.844 8.63059 5.11823L6.31828 7.43274L6.31829 0.702029C6.31829 0.313719 6.00457 -1.67218e-07 5.61626 -1.84192e-07C5.22795 -2.01166e-07 4.91423 0.313719 4.91423 0.702029L4.91423 7.43054L2.60192 5.12043C2.32769 4.8462 1.88234 4.8462 1.60811 5.12043C1.33387 5.39466 1.33387 5.84001 1.60811 6.11424L5.11825 9.62439L5.12045 9.62219Z" fill="#7F5DE6" />
                        </g>
                        <defs>
                            <clipPath id="clip0_3_209">
                                <rect width="9.82841" height="11.2325" fill="white" transform="translate(11.2324) rotate(90)" />
                            </clipPath>
                        </defs>
                    </svg>
                </span>
                Continue Navegando
            </div>

            {/* <Slider {...settings} className="lg:mb-20 mb-5">
                {banners.map((banner) => (
                    <div key={banner.id}>
                        {isMobile ? (
                            <img src={`/storage/${banner.img_mobile}`} className="w-full" alt={banner.name} />
                        ) : (
                            <img src={`/storage/${banner.img}`} className="w-full" alt={banner.name} />
                        )}
                    </div>
                ))}
                    
            </Slider> */}
            <Slider {...settings} className="lg:mb-20 mb-5">
                <div>
                    {isMobile ? (
                        <img src={`/case.png`} className="w-full" alt="" />
                    ) : (
                        <img src={`/case.png`} className="w-full" alt="" />
                    )}
                </div>
                <div>
                    {isMobile ? (
                        <img src={`/case.png`} className="w-full" alt="" />
                    ) : (
                        <img src={`/case.png`} className="w-full" alt="" />
                    )}
                </div>
                <div>
                    {isMobile ? (
                        <img src={`/case.png`} className="w-full" alt="" />
                    ) : (
                        <img src={`/case.png`} className="w-full" alt="" />
                    )}
                </div>
            </Slider>
        </section>
    );
}
