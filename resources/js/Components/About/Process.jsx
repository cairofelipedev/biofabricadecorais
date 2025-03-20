import { useRef } from 'react';
import style from './About.module.scss'
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Process() {
    // Container 1
    const container2 = useRef()
    const { scrollYProgress } = useScroll({
        target: container2,
        offset: ['start end', 'end start']
    })

    // COntainer 2
    const container1 = useRef()
    const { scrollYProgress2 } = useScroll({
        target: container1,
        offset: ['start end', 'end start']
    })

    const topFloatingSm = useTransform(scrollYProgress, [0, 1], [50, -100])
    const topFloatingLg = useTransform(scrollYProgress, [0, 1], [300, -100])

    return (
        <>
            <div className={style.containerLine}>
                <svg className={style.line} width="1920" height="1111" viewBox="0 0 1920 1111" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1923 1C1818.5 11.6667 1620.8 93 1666 333C1711.2 573 1594.5 666 1530.5 682.5C1294.5 712.833 829.9 822.2 859.5 1017C889.1 1211.8 298.167 1056.5 -1 954.5" stroke="#35bbed" />
                </svg>
            </div>
            <div className={style.containerLine2}>
                <svg className={style.line2} width="1920" height="1111" viewBox="0 0 1920 1111" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M-1 1C103.5 11.6667 301.2 93 256 333C210.8 573 327.5 666 391.5 682.5C627.5 712.833 1092.1 822.2 1062.5 1017C1032.9 1211.8 1623.83 1056.5 1923 954.5" stroke="#DDE4EF" />
                </svg>
            </div>

            <section className={style.container} ref={container1}>



                {/* Text Area */}
                <div className={style.textArea}>
                    {/* Title */}
                    <h1 className={style.title}>O que é a <br></br>Biofábrica de Corais?</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Somos uma startup de biotecnologia dedicada à restauração de ecossistemas recifais, com o compromisso de desenvolver produtos, processos e serviços inovadores que promovam a recuperação e resiliência dos corais.
                        <br /><br />
                        A Biofábrica de Corais atua em diversas frentes, combinando educação ambiental e biotecnologia para contribuição a restauração dos recifes. Através do cultivo de corais, utilizamos técnicas avançadas para revitalizar esses ecossistemas, garantindo sua conservação para as futuras gerações.
                    </p>
                    {/* Plus Button */}
                    <a href="" class={style.plusButton}>
                        <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white" />
                        </svg>
                    </a>
                </div>

                {/* Floating Image */}
                <motion.div
                    className={`${style.floatingImage} ${style.first}`}
                    scrollYProgress={scrollYProgress}
                    style={{ top: topFloatingSm }}
                >
                    <img loading="lazy" src="./gifs/giphy3.gif" alt="foto01.png" />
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
                            <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white" />
                        </svg>
                    </a>
                </div>

                {/* Floating Image */}
                <motion.div
                    className={`${style.floatingImage} ${style.second}`}
                    scrollYProgress={scrollYProgress}
                    style={{ top: topFloatingLg }}
                >
                    <img loading="lazy" src="./gifs/giphy4.gif" alt="foto01.png" />
                </motion.div>

                {/* Counter */}
                <div className={`${style.counter} ${style.second}`}>
                    02
                </div>

            </section>

        </>
    );
}