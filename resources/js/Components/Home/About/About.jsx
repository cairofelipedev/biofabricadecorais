import { useRef } from 'react';
import style from './About.module.scss'
import { motion, useScroll, useTransform } from 'framer-motion';

export default function About() {
    // Container 1
    const container2 = useRef()
    const { scrollYProgress } = useScroll ({
        target: container2,
        offset: ['start end', 'end start']
    })

    // COntainer 2
    const container1 = useRef()
    const { scrollYProgress2 } = useScroll ({
        target: container1,
        offset: ['start end', 'end start']
    })

    const topFloatingSm = useTransform(scrollYProgress, [0, 1], [50, -100])
    const topFloatingLg = useTransform(scrollYProgress, [0, 1], [300, -100])

    return (
        <>
            <section className={style.container} ref={container1}>
                        
                {/* Text Area */}
                <div className={style.textArea}>
                    {/* Title */}
                    <h1 className={style.title}>O que é a <br></br>Biofábrica de Corais?</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Somos uma startup de biotecnologia e restauração de ecossistemas recifais que atua com o foco em gerar produtos, processos e serviços que contribuam para a restauração e resiliência de corais.
                        <br /><br />
                        A Biofábrica de Corais desenvolve uma série de atividades que envolvem a educação ambiental e a utilização de ferramentas biotecnológicas para gerar processos e serviços que favoreçam a restauração dos recifes, através do cultivo de corais.
                    </p>
                    {/* Plus Button */}
                    <a href="" class={style.plusButton}>
                        <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white"/>
                        </svg>
                    </a>
                </div>

                {/* Floating Image */}
                <motion.div 
                    className={`${style.floatingImage} ${style.first}`}
                    scrollYProgress={scrollYProgress}
                    style={{top: topFloatingSm}}
                >
                    <img src="./floatingImageAbout1.png" alt="foto01.png" />
                </motion.div>

                {/* Counter */}
                <div className={`${style.counter} ${style.first}`}>
                    01
                </div>
            
            </section>


            <section className={style.container} ref={container2}>
                        
                {/* Text Area */}
                <div className={style.textArea}>
                    {/* Title */}
                    <h1 className={style.title}>Por que nosso trabalho é<br></br>importante?</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade, a proteção da costa e a promoção da economia, enquanto esses ecossistemas estão seriamente ameaçados devido às  ações humanas e mudanças climáticas. 
                        <br /><br />
                        Segundo o IPCC (2022), estima-se que até 2050, 90% dos corais podem  ser extintos, devido ao fenômeno de “branqueamento de corais”, que  pode provocar mortalidade nos corais e é causado sobretudo pelo  aquecimento global.
                    </p>
                    {/* Plus Button */}
                    <a href="" class={style.plusButton}>
                        <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white"/>
                        </svg>
                    </a>
                </div>

                {/* Floating Image */}
                <motion.div 
                    className={`${style.floatingImage} ${style.second}`}
                    scrollYProgress={scrollYProgress}
                    style={{top: topFloatingLg}}
                >
                    <img src="./floatingImageAbout2.png" alt="foto01.png" />
                </motion.div>

                {/* Counter */}
                <div className={`${style.counter} ${style.second}`}>
                    02
                </div>
            
            </section>
        
        </>
    );
}