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
                    {/* Counter */}
                    <div className={`${style.counter} ${style.first}`}>
                        01
                    </div>
                    {/* Title */}
                    <h1 className={style.title}>Os corais estão em risco</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Estes corais são os mais atingidos pelo efeito das mudanças climáticas e correm
                        o risco de muito em breve desaparecer da região.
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
                    <img src="./BANNER-07.jpg" alt="foto01.png" />
                </motion.div>
            
            </section>


            <section className={style.container} ref={container2}>
                        
                {/* Text Area */}
                <div className={style.textArea}>
                    {/* Counter */}
                    <div className={`${style.counter} ${style.second}`}>
                        02
                    </div>
                    {/* Title */}
                    <h1 className={style.title}>Mas ainda há esperança</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Estamos trabalhando para que isso não aconteça e para que as espécies continuem com seu importante papel para a fauna marinha e proteção de praias e cidades.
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
                    <img src="./BANNER-01.jpg" alt="foto01.png" />
                </motion.div>
            
            </section>

            <section className={style.container} ref={container1}>
                        
                {/* Text Area */}
                <div className={style.textArea}>
                    {/* Counter */}
                    <div className={`${style.counter} ${style.first}`}>
                        03
                    </div>
                    {/* Title */}
                    <h1 className={style.title}>Você tem um papel importante</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Ao adotar, por um valor simbólico, uma das peças dessas espécies de corais, você pode transformar a vida marinha e as praias nordestinas.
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
                    className={`${style.floatingImage} ${style.three}`}
                    scrollYProgress={scrollYProgress}
                    style={{top: topFloatingLg}}
                >
                    <img src="./desvendandooscorais.jpg" alt="foto01.png" />
                </motion.div>
            
            </section>
        
        </>
    );
}