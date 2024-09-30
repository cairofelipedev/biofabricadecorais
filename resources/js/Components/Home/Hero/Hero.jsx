import { useState, useEffect } from 'react';
import style from './Hero.module.scss'
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react'
import style2 from '../About/About.module.scss'
// Importando o Slider do react-slick
import Slider from "react-slick";
// Importando ícones do react-icons
import { FaArrowRight, FaInstagram, FaLinkedin, FaTiktok } from 'react-icons/fa';
export default function Hero() {
    const nextSectionRef = useRef(); // Referência para a próxima seção
    const container = useRef()
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start start', 'end end'],
    })

    const width = useTransform(scrollYProgress, [0, 0.5], ["100vw", "85vw"])
    const height = useTransform(scrollYProgress, [0, 0.5], ["100vh", "85vh"])
    const borderRadius = useTransform(scrollYProgress, [0, 0.5], ["0px", "40px"])

    // Configuração do Slider
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        fade: true,
        cssEase: 'linear',
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false,
    };

    const container2 = useRef()

    // COntainer 2
    const container1 = useRef()
    const { scrollYProgress2 } = useScroll({
        target: container1,
        offset: ['start end', 'end start']
    })

    const topFloatingSm = useTransform(scrollYProgress, [0, 1], [50, -100])
    const topFloatingLg = useTransform(scrollYProgress, [0, 1], [300, -100])

    // Função para rolar para a próxima seção
    const scrollToNextSection = () => {
        if (nextSectionRef.current) {
            nextSectionRef.current.scrollIntoView({ behavior: 'smooth' });
        } else {
            console.error("nextSectionRef is not defined");
        }
    };

    // Títulos para o carrossel
    const titles = [
        "Você pode ajudar a salvar os oceanos",
        "Você conhece o turismo regenerativo?",
        "Seja um apoiador"
    ];
    const [currentTitle, setCurrentTitle] = useState(0);

    useEffect(() => {
        // Temporizador para mudar o título a cada 3 segundos
        const intervalId = setInterval(() => {
            setCurrentTitle((prevIndex) => (prevIndex + 1) % titles.length);
        }, 3000); // 3 segundos

        // Limpar o intervalo ao desmontar o componente
        return () => clearInterval(intervalId);
    }, [titles.length]);

    return (
        <>
            <section className={`${style.offContainer} z-0`} ref={container}>
                <div className={style.container}>
                    {/* Internal Container */}
                    <motion.article
                        className={style.internalContainer}
                        scrollYProgress={scrollYProgress}
                        style={{ width, height, borderRadius }}
                    >
                        {/* Background Video */}
                        <motion.video className={style.videoBackground}
                            src="./video/videobfc2.mp4"
                            autoPlay
                            loop
                            muted
                            scrollYProgress={scrollYProgress}
                            style={{ borderRadius }}
                        />

                        {/* <NavBar2 /> */}

                        {/* Hero Text - Slider */}
                        <div className="pt-40 space-y-10">
                            {/* <Slider {...settings}>
                                <div className="text-white text-4xl lg:text-5xl text-center py-10">
                                    <h1>Você pode ajudar a salvar os oceanos</h1>
                                </div>
                                <div className="text-white text-4xl lg:text-5xl text-center py-10">
                                    <h1>Você conhece o turismo regenerativo?</h1>
                                </div>
                                <div className="text-white text-4xl lg:text-5xl text-center py-10">
                                    <h1>Seja um apoiador</h1>
                                </div>
                            </Slider> */}
                            <div className={style.heroTextArea}>
                                {/* Transição de Títulos */}
                                <motion.div
                                    key={currentTitle}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.5 }}
                                    className=""
                                >
                                    <h1>{titles[currentTitle]}</h1>
                                </motion.div>

                                <p>Conheça o projeto</p>
                                {/* <motion.a href='#' className={style.callToAction}>
                                <FaArrowRight size={11} color="#fff" />
                            </motion.a> */}
                                <div className={`${style.textArea} cursor-pointer`} onClick={scrollToNextSection}>
                                    <div className={`${style.callToAction}`}>
                                        <span className={style.iconScroll}>
                                            <svg width="20" height="16" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <g clip-path="url(#clip0_3_209)">
                                                    <path d="M5.12045 9.62219C5.39468 9.89642 5.84003 9.89642 6.11426 9.62219L9.62441 6.11205C9.89864 5.83781 9.89864 5.39246 9.62441 5.11823C9.35017 4.844 8.90483 4.844 8.63059 5.11823L6.31828 7.43274L6.31829 0.702029C6.31829 0.313719 6.00457 -1.67218e-07 5.61626 -1.84192e-07C5.22795 -2.01166e-07 4.91423 0.313719 4.91423 0.702029L4.91423 7.43054L2.60192 5.12043C2.32769 4.8462 1.88234 4.8462 1.60811 5.12043C1.33387 5.39466 1.33387 5.84001 1.60811 6.11424L5.11825 9.62439L5.12045 9.62219Z" fill="#F7D177" />
                                                </g>
                                                <defs>
                                                    <clipPath id="clip0_3_209">
                                                        <rect width="9.82841" height="11.2325" fill="white" transform="translate(11.2324) rotate(90)" />
                                                    </clipPath>
                                                </defs>
                                            </svg>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Bottom Area */}
                        <div className={style.containerBottomArea}>
                            <div className={style.bottomArea}>
                                {/* Icon Area */}
                                <div className={style.iconArea}>
                                    <img src="./coralIcon.png" alt="" />
                                    <p>Você pode ajudar a Salvar os oceanos junto conosco nessa jornada agora mesmo!</p>
                                </div>

                                {/* Social Icons */}
                                <div className={style.socialIcons}>
                                    {/* Instagram */}
                                    <a href="#">
                                        <FaInstagram size={24} color="#0049C4" />
                                    </a>
                                    {/* Linkedin */}
                                    <a href="#">
                                        <FaLinkedin size={24} color="#0049C4" />
                                    </a>
                                    {/* TikTok */}
                                    <a href="#">
                                        <FaTiktok size={24} color="#0049C4" />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Dot */}
                        <div className={style.dotDecorator}></div>

                        {/* Scroll Animation */}
                        <span className={style.scrollAnimationArea}>
                            <div className={style.mouseBody}>
                                <div className={style.dot}></div>
                            </div>
                        </span>
                    </motion.article>
                </div>
            </section>
            <div ref={nextSectionRef}></div>

        </>
    )
}
