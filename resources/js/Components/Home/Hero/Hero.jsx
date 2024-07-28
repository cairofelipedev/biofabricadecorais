import style from './Hero.module.scss'
import { Link } from '@inertiajs/react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Lenis from 'lenis'
import { useRef, useEffect } from 'react'

export default function Hero() {
    const lenis = new Lenis()

    useEffect(() => {
        lenis.on('scroll', (e) => {
            console.log(e)
        })

        function raf(time) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }

        requestAnimationFrame(raf)

        return () => {
            lenis.destroy()
        }
    }, [lenis])

    const container = useRef()
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start start', 'end end'],
    })

    const width = useTransform(scrollYProgress, [0, 0.5], ["100vw", "85vw"])
    const height = useTransform(scrollYProgress, [0, 0.5], ["100vh", "85vh"])
    const borderRadius = useTransform(scrollYProgress, [0, 0.5], ["0px", "40px"])

    return (
        <section className={style.offContainer} ref={container}>
            <div className={style.container}>
                {/* Internal Container */}
                <motion.article 
                    className={style.internalContainer}
                    scrollYProgress={scrollYProgress}
                    style={{ width, height, borderRadius }}
                >
                    {/* Background Video */}
                    <motion.video className={style.videoBackground} 
                        src="./video/backgroundFooter.mp4"
                        autoPlay
                        loop
                        muted
                        scrollYProgress={scrollYProgress}
                        style={{ borderRadius }}
                    />  

                    {/* Navbar */}
                    <nav className={style.navBar}>
                        {/* Logo */}
                        <img className={style.logo} src="./logoWhite.png" alt="logo" />

                        {/* Links */}
                        <div className={style.areaLinks}>
                            <Link href='#'>Parceiras</Link>
                            <Link href='#'>Experiências</Link>
                            <Link href='#'>Adoção</Link>
                            <Link href='#'>Impacto</Link>
                        </div>

                        {/* Buttons Area */}
                        <div className={style.buttonsArea}>
                            <button className={style.shopButton}>
                                <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clipPath="url(#clip0_164_273)">
                                        <path d="M8.75 12.5L15 5L21.25 12.5" stroke="#35BBED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        <path d="M26.25 12.5L23.75 22.5C23.6331 23.2165 23.3189 23.8591 22.8621 24.3159C22.4053 24.7726 21.8349 25.0147 21.25 25H8.75C8.16513 25.0147 7.59465 24.7726 7.13786 24.3159C6.68106 23.8591 6.36688 23.2165 6.25 22.5L3.75 12.5H26.25Z" stroke="#35BBED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        <path d="M15 21.25C16.3807 21.25 17.5 20.1307 17.5 18.75C17.5 17.3693 16.3807 16.25 15 16.25C13.6193 16.25 12.5 17.3693 12.5 18.75C12.5 20.1307 13.6193 21.25 15 21.25Z" stroke="#35BBED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_164_273">
                                            <rect width="30" height="30" fill="white"/>
                                        </clipPath>
                                    </defs>
                                </svg>
                            </button>

                            <Link className={style.callToAction}>
                                Adote um coral
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                                </svg>
                            </Link>
                        </div>
                    </nav>

                    {/* Hero Text */}
                    <div className={style.heroTextArea}>
                        <h1>Você pode ajudar a Salvar os oceanos</h1>
                        <p>Você pode ajudar a Salvar os oceano junto conosco nesse jornada agora mesmo!</p>
                        <div className={style.buttonsArea}>
                            <Link className={style.secondaryCallToAction}>Sobre o projeto</Link>
                            <Link className={style.callToAction}>Adote um coral</Link>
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
    )
}
