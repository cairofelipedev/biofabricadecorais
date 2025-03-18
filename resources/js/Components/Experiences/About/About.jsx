import { useRef } from 'react';
import style from './About.module.scss'
import { motion, useScroll, useTransform } from 'framer-motion';

export default function About() {
    // Container 1
    const container = useRef()
    const { scrollYProgress } = useScroll({
        target: container.current,
        offset: ['start end', 'end start']
    })

    // COntainer 2
    const container1 = useRef()
    const { scrollYProgress2 } = useScroll({
        target: container1,
        offset: ['start end', 'end start']
    })

    const topFloatingSm = useTransform(scrollYProgress, [0, 1], [50, -100])
    const topFloatingLg = useTransform(scrollYProgress, [0, 1], [300, -200])

    return (
        <>
            {/* BackGorund Gradient TOp */}
            <div className={style.backgroundGradientTop}></div>

            <section className={style.container} ref={container}>

                {/* Text Area */}
                <div className={style.textArea}>
                    {/* Counter */}
                    <div className={`${style.counter} ${style.first}`}>
                        01
                    </div>
                    {/* Title */}
                    <h1 className={style.title}>Despertar Coralíneo</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Uma experiência exclusiva de cultivo de corais
                    </p>
                    {/* Plus Button */}
                    <a href="" class={style.plusButton}>
                        <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white" />
                        </svg>
                    </a>
                    <motion.div
                        className={`${style.floatingImage} ${style.second}`}
                        scrollYProgress={scrollYProgress}
                        style={{ top: topFloatingSm }}
                    >
                        <img src="./2.jpg" alt="foto01.png" />
                    </motion.div>
                    {/* Image Product*/}
                    <img src="./universo3.png" alt="" className="rounded-2xl" />
                    {/* Call To Ation */}
                    <a href="https://mymento.com.br/biofabrica-de-corais/despertar-coralineo-uma-experiencia-exclusiva-de-cultivo-de-corais-5798" className={style.callToAction}>
                        Agendar Agora
                        <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#2B4CC5" />
                        </svg>
                    </a>
                </div>

                {/* Floating Image */}
                <motion.div
                    className={`${style.floatingImage} ${style.first}`}
                    scrollYProgress={scrollYProgress}
                    style={{ top: topFloatingLg }}
                >
                    <img src="./parceiros1.png" alt="foto01.png" />
                </motion.div>


            </section>


            <section className={style.container} ref={container}>

                {/* Text Area */}
                <div className={style.textArea}>
                    {/* Counter */}
                    <div className={`${style.counter} ${style.second}`}>
                        02
                    </div>
                    {/* Title */}
                    <h1 className={style.title}>Propósito Recifal</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Uma experiência única com jangada, flutuação, coral e ciência
                    </p>
                    {/* Plus Button */}
                    <a href="" class={style.plusButton}>
                        <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white" />
                        </svg>
                    </a>
                    {/* Image Product*/}
                    <motion.div
                        className={`${style.floatingImage} ${style.first}`}
                        scrollYProgress={scrollYProgress}
                        style={{ top: topFloatingLg }}
                    >
                        <img src="./bio7.jpg" alt="foto01.png" />
                    </motion.div>

                    <img src="./recifal.png" alt="" className="rounded-2xl" />
                    {/* Call To Ation */}
                    <a href="https://app.mymento.com.br/biofabrica-de-corais/proposito-recifal-uma-experiencia-unica-com-jangada-flutuacao-coral-e-ciencia-5947" className={style.callToAction}>
                        Agendar Agora
                        <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#2B4CC5" />
                        </svg>
                    </a>
                </div>

                {/* Floating Image */}
                <motion.div
                    className={`${style.floatingImage} ${style.second}`}
                    scrollYProgress={scrollYProgress}
                    style={{ top: topFloatingSm }}
                >
                    <img src="./universo1.jpg" alt="foto01.png" />
                </motion.div>

            </section>

            <section className={style.container} ref={container}>

                {/* Text Area */}
                <div className={style.textArea}>
                    {/* Counter */}
                    <div className={`${style.counter} ${style.first}`}>
                        03
                    </div>
                    {/* Title */}
                    <h1 className={style.title}>Liberdade Azul</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Um registro memorável da sua experiência de regenerar corais
                    </p>
                    {/* Plus Button */}
                    <a href="" class={style.plusButton}>
                        <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white" />
                        </svg>
                    </a>
                    {/* Image Product*/}
                    <motion.div
                        className={`${style.floatingImage} ${style.second}`}
                        scrollYProgress={scrollYProgress}
                        style={{ top: topFloatingSm }}
                    >
                        <img src="./liberdadeazul.jpg" alt="foto01.png" />
                    </motion.div>
                    <img src="./Scuba_03-1.jpg" alt="" className="rounded-2xl" />
                    {/* Call To Ation */}
                    <a href="https://app.mymento.com.br/biofabrica-de-corais/liberdade-azul-um-registro-memoravel-da-sua-experiencia-de-regenerar-corais-5952" className={style.callToAction}>
                        Agendar Agora
                        <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#2B4CC5" />
                        </svg>
                    </a>
                </div>

                {/* Floating Image */}
                <motion.div
                    className={`${style.floatingImage} ${style.three}`}
                    scrollYProgress={scrollYProgress}
                    style={{ top: topFloatingLg }}
                >
                    <img src="./azul.png" alt="foto01.png" />
                </motion.div>

            </section>

            <section className={style.container} ref={container}>

                {/* Text Area */}
                <div className={style.textArea}>
                    {/* Counter */}
                    <div className={`${style.counter} ${style.second}`}>
                        04
                    </div>
                    {/* Title */}
                    <h1 className={style.title}>Imersão oceânica</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Um mergulho no mundo dos corais
                    </p>
                    {/* Plus Button */}
                    <a href="https://app.mymento.com.br/biofabrica-de-corais/imersao-oceanica-um-mergulho-no-mundo-dos-corais-5951" class={style.plusButton}>
                        <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white" />
                        </svg>
                    </a>
                    {/* Image Product*/}
                    <img src="./imersao.png" alt="" className="rounded-2xl" />
                    {/* Call To Ation */}
                    <a href="https://app.mymento.com.br/biofabrica-de-corais/imersao-oceanica-um-mergulho-no-mundo-dos-corais-5951" className={style.callToAction}>
                        Agendar Agora
                        <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#2B4CC5" />
                        </svg>
                    </a>
                </div>
                <motion.div
                        className={`${style.floatingImage} ${style.first}`}
                        scrollYProgress={scrollYProgress}
                        style={{ top: topFloatingSm }}
                    >
                        <img src="./BANNER-07.jpg" alt="foto01.png" />
                    </motion.div>
                {/* Floating Image */}
                <motion.div
                    className={`${style.floatingImage} ${style.second}`}
                    scrollYProgress={scrollYProgress}
                    style={{ top: topFloatingLg }}
                >
                    <img src="./oceanica.png" alt="foto01.png" />
                </motion.div>

            </section>

        </>
    );
}