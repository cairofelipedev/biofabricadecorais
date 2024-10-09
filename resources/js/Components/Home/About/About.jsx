import { useRef } from 'react';
import style from './About.module.scss'
import { motion, useScroll, useTransform } from 'framer-motion';

export default function About() {
    const container = useRef()
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start end', 'end start']
    })



    const topFloatingSm = useTransform(scrollYProgress, [0, 1], [-140, -320])
    const topFloatingLg = useTransform(scrollYProgress, [0, 1], [-80, -240])
    const topFloatingX = useTransform(scrollYProgress, [0, 1], [200, -240])
    const topFloatingXL = useTransform(scrollYProgress, [0, 1], [300, -240])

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
                    <p className={style.subTitle}> Somos uma <span>startup de biotecnologia e restauração de ecossistemas recifais </span> <br /> que atua com o foco em gerar produtos,  processos e serviços que contribuam para <br />a restauração e resiliência de corais.</p>
                    <p className={style.subTitle}>A <span>Biofábrica de Corais</span> desenvolve uma série de atividades que envolvem <br /> a educação   ambiental e a utilização de ferramentas biotecnológicas para gerar  <br />processos e serviços que favoreçam a  <br /> restauração dos recifes, através do cultivo de corais.</p>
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
                    </div>
                </div>
            </section >
        </>
    );
}