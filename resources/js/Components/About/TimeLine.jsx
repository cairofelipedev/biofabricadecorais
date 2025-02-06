import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import style from './TimeLine.module.css';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

export function CardCarrosel({ text, date, img, alt, text2 }) {
    return (
        <article className={`${style.card} bg-white mx-5`}>
            <img loading="lazy" src={img} alt={alt} />
            <div className={style.areaInformation}>
                <p className={style.text}>{text}</p>
                <p className={style.text2}>{text2}</p>
                <h1 className={style.date}>{date}</h1>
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
            <h1 id='linhadotempo' className={style.sectionTitle}>Timeline</h1>
            <div className="mx-auto max-w-screen-xl">
                <Slider {...settings}>
                    <div>
                        <CardCarrosel
                            date={'2015'}
                            // text={'O Inicio de tudo'}
                            text2={'Buscamos nos inspirar na biologia dos animais para redigir ações de manejos de corais nativos'}
                            img={'https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/IMG-20180302-WA0076-300x225.jpg.webp'}
                            alt={'Imagem'}
                        />
                    </div>
                    <div>
                        <CardCarrosel
                            date={'2016'}
                            // text={'O Inicio de tudo'}
                            text2={'Incubamos as atividades com corais, via o manejo de esponjas'}
                            img={'https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/03/2016-300x225.png.webp'}
                            alt={'Imagem'}
                        />
                    </div>
                    <div>
                        <CardCarrosel
                            date={'2017'}
                            // text={'O Inicio de tudo'}
                            text2={'Desenvolvemos nossa 1 patente com o cultivo de esponjas do mar e recebemos licença da ICMBIO para trabalhar com os primeiros manejos de corais em Porto de Galinhas'}
                            img={'https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/WhatsApp-Image-2017-12-05-at-17.24.01-300x225.jpg.webp'}
                            alt={'Imagem'}
                        />
                    </div>
                    <div>
                        <CardCarrosel
                            date={'2018'}
                            // text={'O Inicio de tudo'}
                            text2={'Produzimos patente do dispositivo de corais e aumentamos a equipe com a aprovação do primeiro projeto do grupo com foco na reconstituição ambiental (Fundação Grupo Boticário)'}
                            img={'https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/IMG-20180302-WA0076-1-300x225.jpg.webp'}
                            alt={'Imagem'}
                        />
                    </div>
                    <div>
                        <CardCarrosel
                            date={'2019'}
                            // text={'O Inicio de tudo'}
                            text2={'Realizamos os primeiros eventos presenciais de educação ambiental e de capacitação com a comunidade local'}
                            img={'https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/IMG-20180302-WA0076-2-300x225.jpg.webp'}
                            alt={'Imagem'}
                        />
                    </div>
                    <div>
                        <CardCarrosel
                            date={'2020'}
                            // text={'O Inicio de tudo'}
                            text2={'Aprovamos mais 2 projetos: O primeiro na Uber Brasil com foco na capacitação técnica de profissionais locais; o segundo no instituto Serrapilheira com o podcast "Um Mar de Histórias"'}
                            img={'https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/Oficina-de-mapeamento-Ronaldo-Guillen-6-300x225.jpg.webp'}
                            alt={'Imagem'}
                        />
                    </div>
                    <div>
                        <CardCarrosel
                            date={'2021'}
                            // text={'O Inicio de tudo'}
                            text2={'Biofábrica de Corais se torna uma startup de bioteclogogia e aprova mais 3 projetos: WWF Brasil; Fundação Grupo Boticário; PoloTec UFPE'}
                            img={'https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/IMG-20180302-WA0076-3-300x225.jpg.webp'}
                            alt={'Imagem'}
                        />
                    </div>
                </Slider>
            </div>
        </section>
    );
}
