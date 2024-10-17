import { useRef } from 'react';
import style from './About.module.scss'
import { motion, useScroll, useTransform } from 'framer-motion';

export default function About() {
    const container = useRef()
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start end', 'end start']
    })



    const topFloatingSm = useTransform(scrollYProgress, [0, 1], [-200, 0])
    const topFloatingLg = useTransform(scrollYProgress, [0, 1], [-140, -300])
    const topFloatingX = useTransform(scrollYProgress, [0, 1], [200, -300])
    const topFloatingXL = useTransform(scrollYProgress, [0, 1], [200, -600])
    const topFloatingFive = useTransform(scrollYProgress, [0, 1], [-300, -700])
    const topFloatingSix = useTransform(scrollYProgress, [0, 1], [-500, -100])
    const topFloatingSeven = useTransform(scrollYProgress, [0, 1], [-600, 100])

    return (
        <>
            <section className={`${style.container}`} ref={container}>

                <div className={style.containerLine}>
                    <svg className={style.line} width="1920" height="1111" viewBox="0 0 1920 1111" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M-1 1C103.5 11.6667 301.2 93 256 333C210.8 573 327.5 666 391.5 682.5C627.5 712.833 1092.1 822.2 1062.5 1017C1032.9 1211.8 1623.83 1056.5 1923 954.5" stroke="#35bbed" />
                    </svg>
                </div>

                <div className={style.containerLine2}>
                    <svg className={style.line} width="1920" height="1111" viewBox="0 0 1920 1111" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M-1 1C103.5 11.6667 301.2 93 256 333C210.8 573 327.5 666 391.5 682.5C627.5 712.833 1092.1 822.2 1062.5 1017C1032.9 1211.8 1623.83 1056.5 1923 954.5" stroke="#DDE4EF" />
                    </svg>
                </div>

                {/* Content Area */}
                <div className={style.contentArea}>

                    {/* Counter */}
                    {/* <div className={`${style.counter} ${style.second}`}>
                        03
                    </div> */}

                    {/* Section Title */}
                    <h2 className={style.sectionTitle}>O que é a <br></br>Biofábrica de Corais?</h2>
                    <p className={style.subTitle}> Somos umastartup de biotecnologia e restauração de ecossistemas recifais <br /> que atua com o foco em gerar produtos,  processos e serviços que contribuam para <br />a restauração e resiliência de corais.</p>
                    <p className={style.subTitle}>A Biofábrica de Corais desenvolve uma série de atividades que envolvem <br /> a educação   ambiental e a utilização de ferramentas biotecnológicas para gerar  <br />processos e serviços que favoreçam a  <br /> restauração dos recifes, através do cultivo de corais.</p>
                    <div className={style.buttonsArea}>
                        <a href="/quem-somos" className={style.callToActionPrincipal}>
                            <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white"/>
                            </svg>
                        </a>
                    </div>
                    {/* Numbers Area */}
                    <div className={style.numbersArea}>
                        {/* Images Floating */}
                        <motion.img
                            className={`${style.floatingImage} ${style.first}`}
                            src="./floatingImage4.png" alt="Image Floating"
                            scrollYProgress={scrollYProgress}
                            style={{ top: topFloatingSm }}
                        />
                        <motion.img
                            className={`${style.floatingImage} ${style.second}`}
                            src="./floatingImage5.png" alt="Image Floating"
                            scrollYProgress={scrollYProgress}
                            style={{ top: topFloatingLg }}
                        />
                        <motion.img
                            className={`${style.floatingImage} ${style.third}`}
                            src="./floatingImage6.png" alt="Image Floating"
                            scrollYProgress={scrollYProgress}
                            style={{ top: topFloatingX }}
                        />
                        <motion.img
                            className={`${style.floatingImage} ${style.fouth}`}
                            src="./floatingImage7.png" alt="Image Floating"
                            scrollYProgress={scrollYProgress}
                            style={{ top: topFloatingXL }}
                        />
                        <motion.img
                            className={`${style.floatingImage} ${style.third}`}
                            src="./floatingImage6.png" alt="Image Floating"
                            scrollYProgress={scrollYProgress}
                            style={{ top: topFloatingX }}
                        />
                        <motion.img
                            className={`${style.floatingImage} ${style.fouth}`}
                            src="./floatingImage7.png" alt="Image Floating"
                            scrollYProgress={scrollYProgress}
                            style={{ top: topFloatingXL }}
                        />
                        <motion.img
                            className={`${style.floatingImage} ${style.five}`}
                            src="./floatingImage7.png" alt="Image Floating"
                            scrollYProgress={scrollYProgress}
                            style={{ top: topFloatingFive }}
                        />
                        <motion.img
                            className={`${style.floatingImage} ${style.six}`}
                            src="./floatingImage7.png" alt="Image Floating"
                            scrollYProgress={scrollYProgress}
                            style={{ top: topFloatingSix }}
                        />
                        <motion.img
                            className={`${style.floatingImage} ${style.seven}`}
                            src="./floatingImage7.png" alt="Image Floating"
                            scrollYProgress={scrollYProgress}
                            style={{ top: topFloatingSeven }}
                        />
                    </div>
                </div>
            </section >
        </>
    );
}