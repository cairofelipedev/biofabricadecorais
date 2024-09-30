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
                                    className="text-white text-4xl lg:text-5xl text-center py-10"
                                >
                                    <h1>{titles[currentTitle]}</h1>
                                </motion.div>

                                <p>Conheça a Biofábrica de Corais</p>
                                {/* <motion.a href='#' className={style.callToAction}>
                                <FaArrowRight size={11} color="#fff" />
                            </motion.a> */}
                                <div className={`${style.textArea} cursor-pointer`} onClick={scrollToNextSection}>
                                    <div className={`${style.scrollAnimation}`}>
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
                        {/* <div className={style.dotDecorator}></div> */}

                        {/* Scroll Animation */}
                        {/* <span className={style.scrollAnimationArea}>
                            <div className={style.mouseBody}>
                                <div className={style.dot}></div>
                            </div>
                        </span> */}
                    </motion.article>
                </div>
            </section>
            <div ref={nextSectionRef}></div>

            <div className={style2.containerLine}>
                <svg className={style2.line} width="1920" height="1111" viewBox="0 0 1920 1111" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1923 1C1818.5 11.6667 1620.8 93 1666 333C1711.2 573 1594.5 666 1530.5 682.5C1294.5 712.833 829.9 822.2 859.5 1017C889.1 1211.8 298.167 1056.5 -1 954.5" stroke="#35bbed" />
                </svg>
            </div>
            <div className={style2.containerLine2}>
                <svg className={style2.line2} width="1920" height="1111" viewBox="0 0 1920 1111" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M-1 1C103.5 11.6667 301.2 93 256 333C210.8 573 327.5 666 391.5 682.5C627.5 712.833 1092.1 822.2 1062.5 1017C1032.9 1211.8 1623.83 1056.5 1923 954.5" stroke="#DDE4EF" />
                </svg>
            </div>

            <section className={style2.container} ref={container1}>


                {/* Text Area */}
                <div className={style2.textArea}>
                    {/* Title */}
                    <h1 className={style2.title}>O que é a <br></br>Biofábrica de Corais?</h1>
                    {/* Description */}
                    <p className={style2.description}>
                        Somos uma startup de biotecnologia e restauração de ecossistemas recifais que atua com o foco em gerar produtos, processos e serviços que contribuam para a restauração e resiliência de corais.
                        <br /><br />
                        A Biofábrica de Corais desenvolve uma série de atividades que envolvem a educação ambiental e a utilização de ferramentas biotecnológicas para gerar processos e serviços que favoreçam a restauração dos recifes, através do cultivo de corais.
                    </p>
                    {/* Plus Button */}
                    <a href="/quem-somos" class={style2.plusButton}>
                        <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white" />
                        </svg>
                    </a>
                </div>

                {/* Floating Image */}
                <motion.div
                    className={`${style2.floatingImage} ${style2.first}`}
                    scrollYProgress={scrollYProgress}
                    style={{ top: topFloatingSm }}
                >
                    <img src="./BANNER-07.jpg" alt="foto01.png" />
                </motion.div>

                {/* Counter */}
                <div className={`${style2.counter} ${style2.first}`}>
                    01
                </div>

            </section>


            <section className={style2.container} ref={container2}>

                {/* Text Area */}
                <div className={style2.textArea}>
                    {/* Title */}
                    <h1 className={style2.title}>Por que nosso trabalho é<br></br>importante?</h1>
                    {/* Description */}
                    <p className={style2.description}>
                        Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade, a proteção da costa e a promoção da economia, enquanto esses ecossistemas estão seriamente ameaçados devido às  ações humanas e mudanças climáticas.
                        <br /><br />
                        Segundo o IPCC (2022), estima-se que até 2050, 90% dos corais podem  ser extintos, devido ao fenômeno de “branqueamento de corais”, que  pode provocar mortalidade nos corais e é causado sobretudo pelo  aquecimento global.
                    </p>
                    {/* Plus Button */}
                    <a href="/quem-somos" class={style2.plusButton}>
                        <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white" />
                        </svg>
                    </a>
                </div>

                {/* Floating Image */}
                <motion.div
                    className={`${style2.floatingImage} ${style2.second}`}
                    scrollYProgress={scrollYProgress}
                    style2={{ top: topFloatingLg }}
                >
                    <img src="./BANNER-06.jpg" alt="foto01.png" />
                </motion.div>

                {/* Counter */}
                <div className={`${style2.counter} ${style2.second}`}>
                    02
                </div>

            </section>
        </>
    )
}
