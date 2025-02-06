import { useRef } from 'react';
import style from './Dasafio.module.scss'
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Desafio() {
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

                {/* Content Area */}
                <div className={style.contentArea}>
                    {/* Section Title */}
                    <div className={style.iconDecor}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M182.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L128 109.3l0 293.5L86.6 361.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 402.7l0-293.5 41.4 41.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-96-96z"/></svg>
                    </div>
                    <h2 className={style.sectionTitle}>Principal desafio enfrentado</h2>
                    <p className={style.subTitle}>
                        Caso continuem as tendências atuais de aquecimento global, mais de 90% dos corais estariam ameaçados de extinção até o ano de 2030
                        <br /><br /><br />
                        Segundo o IPCC (2022), estima-se que até 2050, 90% dos corais podem ser extintos, devido ao fenômeno de branqueamento de corais, que pode provocar mortalidade nos corais e é causado sobretudo pelo aquecimento global.
                    </p>
            
                    {/* Numbers Area */}
                    <div className={style.numbersArea}>
                        {/* Images Floating */}
                        <motion.img
                            className={`${style.floatingImage} ${style.first}`}
                            src="./bio5.png" alt="Image Floating"
                            scrollYProgress={scrollYProgress}
                            style={{ top: topFloatingSm }}
                        />
                        
                        <motion.img
                            className={`${style.floatingImage} ${style.third}`}
                            src="./bio4.png" alt="Image Floating"
                            scrollYProgress={scrollYProgress}
                            style={{ top: topFloatingX }}
                        />

                    </div>
                </div>
            </section >
        </>
    );
}