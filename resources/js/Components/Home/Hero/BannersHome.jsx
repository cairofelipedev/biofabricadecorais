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
                        <img src={`/case.png`} className="w-full z-0" alt="" />
                    ) : (
                        <img src={`/case.png`} className="w-full" alt="" />
                    )}

                    <div className="relative bottom-[500px] z-10 flex items-center justify-center">
                        <div>
                            <h1>Loja</h1>
                            <p>Você pode ajudar a Salvar os oceano junto conosco <br /> nesse jornada agora mesmo!</p>
                        </div>
                    </div>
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
