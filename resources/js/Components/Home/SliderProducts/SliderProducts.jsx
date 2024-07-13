import React from "react";
import Slider from "react-slick";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

import style from './SliderProducts.module.css'


export default function SimpleSlider() {
    // Componente para a seta esquerda
    const CustomPrevArrow = ({ onClick }) => (
        <div
            onClick={onClick}
            style={{ ...arrowStyle, left: "10px" }}
        >
            <IoIosArrowBack color="white" size={16} />
        </div>
    );

    // Componente para a seta direita
    const CustomNextArrow = ({ onClick }) => (
        <div
            onClick={onClick}
            style={{ ...arrowStyle, right: "10px" }}
        >
            <IoIosArrowForward color="white" size={16} />
        </div>
    );

    // Estilos das setas
    const arrowStyle = {
        background: "#602380",
        borderRadius: "50%",
        width: "50px",
        height: "50px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "absolute",
        top: "50%",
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

    return (
        <section className={style.sliderContainer}>
            {/* Floating Images */}
            <img src="/images/floatingImage1.png" className={`lg:block hidden ${style.floatingImage} ${style.flot1}`} alt="Imagem Flutuante 1" />
            <img src="/images/floatingImage2.png" className={`lg:block hidden ${style.floatingImage} ${style.flot2}`} alt="Imagem Flutuante 2" />
            <img src="/images/floatingImage3.png" className={`lg:block hidden ${style.floatingImage} ${style.flot3}`} alt="Imagem Flutuante 3" />
            <img src="/images/floatingImage4.png" className={`lg:block hidden ${style.floatingImage} ${style.flot4}`} alt="Imagem Flutuante 4" />

            <Slider {...settings}>
                <div className={style.slider}>
                    <article className={style.cardProduct}>
                        <img src="/images/acai1.png" className={style.imageSlider} alt="slide" />
                        <div className={style.textArea}>
                            <h1 className="font-criteria">Açai com ninho</h1>
                            <span className={style.tagMVP}>
                                Destaque
                            </span>
                            <p>No Açaí da Grau você encontra o melhor e mais puro açaí, sem adição de corantes e saborizantes sem adição de corantes e saborizantes</p>
                        </div>
                    </article>
                </div>
                <div className={style.slider}>
                    <article className={style.cardProduct}>
                        <img src="/images/acai2.png" className={style.imageSlider} alt="slide" />
                        <div className={style.textArea}>
                            <h1 className="font-criteria">Açai com ninho</h1>
                            <span className={style.tagMVP}>
                                Destaque
                            </span>
                            <p>No Açaí da Grau você encontra o melhor e mais puro açaí, sem adição de corantes e saborizantes sem adição de corantes e saborizantes</p>
                        </div>
                    </article>
                </div>
                <div className={style.slider}>
                    <article className={style.cardProduct}>
                        <img src="/images/acai3.png" className={style.imageSlider} alt="slide" />
                        <div className={style.textArea}>
                            <h1 className="font-criteria">Açai com ninho</h1>
                            <span className={style.tagMVP}>Mais Vendidos</span>
                            <p>No Açaí da Grau você encontra o melhor e mais puro açaí, sem adição de corantes e saborizantes sem adição de corantes e saborizantes</p>
                        </div>
                    </article>
                </div>
                <div className={style.slider}>
                    <article className={style.cardProduct}>
                        <img src="/images/acai4.png" className={style.imageSlider} alt="slide" />
                        <div className={style.textArea}>
                            <h1 className="font-criteria">Açai com ninho</h1>
                            <span className={style.tagMVP}>Mais Vendidos</span>
                            <p>No Açaí da Grau você encontra o melhor e mais puro açaí, sem adição de corantes e saborizantes sem adição de corantes e saborizantes</p>
                        </div>
                    </article>
                </div>
            </Slider>
        </section>
    );
}
