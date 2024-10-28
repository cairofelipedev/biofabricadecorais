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
            <section className={`${style.offContainer}`} ref={container}>
                <div className={style.container}>
                    {/* Icon Decoration */}
                    <div className={style.iconDecoration}>
                        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_607_613)">
                            <path d="M5.57227 16.9999C11.8841 16.9999 17.0008 11.8832 17.0008 5.57129C17.0008 11.8832 22.1175 16.9999 28.4294 16.9999C22.1175 16.9999 17.0008 22.1166 17.0008 28.4285C17.0008 22.1166 11.8841 16.9999 5.57227 16.9999Z" fill="#0049C4"/>
                            <path opacity="0.3" d="M33 17C33 25.8366 25.8366 33 17 33M33 17C33 8.16344 25.8366 1 17 1M33 17C33 12.5817 25.8366 9 17 9C8.16344 9 1 12.5817 1 17M33 17C33 21.4183 25.8366 25 17 25C8.16344 25 1 21.4183 1 17M17 33C8.16344 33 1 25.8366 1 17M17 33C21.4183 33 25 25.8366 25 17C25 8.16344 21.4183 1 17 1M17 33C12.5817 33 9 25.8366 9 17C9 8.16344 12.5817 1 17 1M17 1C8.16344 1 1 8.16344 1 17" stroke="#0049C4"/>
                            </g>
                            <defs>
                            <clipPath id="clip0_607_613">
                            <rect width="34" height="34" fill="white"/>
                            </clipPath>
                            </defs>
                        </svg>
                    </div>
                    {/* Internal Container */}
                    <motion.article
                        className={style.internalContainer}
                        scrollYProgress={scrollYProgress}
                        style={{ width, height, borderRadius }}
                    >
                        <div className={style.iconDecoInter}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_611_319)">
                                <path d="M12 12L20 7.5" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M12 12V21" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M12 12L4 7.5" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M12 12L20 16.5" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M12 3V12" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M12 12L4 16.5" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </g>
                                <defs>
                                <clipPath id="clip0_611_319">
                                <rect width="24" height="24" fill="white"/>
                                </clipPath>
                                </defs>
                            </svg>
                        </div>
                        {/* Background Video */}
                        <motion.video className={style.videoBackground}
                            // src="./video/videobfc2.mp4"
                            // src="https://static-media-cdn.xapobank.com/videos/homepage/homepage.webm?cache=1729783606613"
                            src="./video/novovideo2.mp4"
                            autoPlay
                            loop
                            muted
                            scrollYProgress={scrollYProgress}
                            style={{ borderRadius }}
                        />

                        {/* <NavBar2 /> */}

                        {/* Hero Text - Slider */}
                        <div className="">
                            {/* <div className={style.heroTextArea}>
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
                            </div> */}

                            <div className={style.middleText}>
                                <h1>Você pode ajudar a salvar os oceanos</h1>
                                <p className={style.description}>Be first to access the future of banking with an all-in-one app that enables you to secure, transact, and grow your Bitcoin wealth. We put financial freedom in your hands with unparalleled security for your holdings, effortless sending and spending, and unique earning opportunities including interest on your Bitcoin, paid out daily.</p>
                                <a onClick={scrollToNextSection}>
                                    <p>Conheça o projeto</p>
                                    <div className={style.buttonArea}>
                                        <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                                        </svg>
                                    </div>
                                </a>
                            </div>
                        </div>
                        {/* Bottom Area */}
                        <div className={style.containerBottomArea}>
                            <div className={style.bottomArea}>
                                {/* Icon Area */}
                                {/* <div className={style.iconArea}>
                                    <img src="./coralIcon.png" alt="" />
                                    <p>Você pode ajudar a Salvar os oceanos junto conosco nessa jornada agora mesmo!</p>
                                </div> */}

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
