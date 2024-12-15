import { useRef } from 'react';
import style from './Importante.module.scss'
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Importante() {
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
                    <h2 className={style.sectionTitle}>Porque esse trabalho é importante</h2>
                </div>

                <div className={style.containerArea}>
                    <div className={style.imageArea}>
                        <img src="./universo4.jpg" alt="" />
                    </div>

                    <div className={style.infoArea}>
                        <p className={style.subTitle}>
                            Aturar em prol dos recifes de corais é uma das ações mais urgentes e emergentes desde o início desde século. os recifes de corais são fundamentais para a manutenção de biodiversidade, a proteção da costa e a promoção da economia, enquanto esses ecossistemas estáticas. Segundo o IPCC(2022), estima-se que até 2050, 90% dos corais podem ser extintos, devido ao fenômeno de branqueamento de corais, que pode provocar mortalidade nos corais e é causado sobretudo pelo aquecimento global.
                        </p>

                        <ul className={style.statsArea}>
                            <li className={style.stat}>
                                <h3>+6mil</h3>
                                <p>Corais salvos</p>
                            </li>
                            <li className={style.stat}>
                                <h3>+200</h3>
                                <p>Pessoas<br />engajadas</p>
                            </li>
                            <li className={style.stat}>
                                <h3>+20</h3>
                                <p>Comercio local<br /> engajado</p>
                            </li>
                        </ul>  
                    </div>
                </div>
            </section >
        </>
    );
}