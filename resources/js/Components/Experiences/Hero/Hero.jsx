import style from './Hero.module.scss'
import { Link } from '@inertiajs/react'
import Lenis from 'lenis'
import { useEffect } from 'react'

export default function HeroExperiences() {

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

    return (
        <section className={style.container}>
            {/* Internal Conteiner */}
            <article className={style.internalContainer}>

                {/* Background Video */}
                <video className={style.videoBackground} 
                    src="./video/video2.mp4"
                    autoPlay='true'
                    loop='true'
                    muted='true'
                >  
                </video>

                {/* Navbat */}
                <nav className={style.navBar}>
                    {/* logo */}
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
                            <img src="./icons/brazilIcon.png" alt="" />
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
                    <h1>Turismo Regenerativo</h1>
                    <p>Experiências para você atuar diretamente na recuperação <br /> do ambiente natural local.</p>
                </div>

            </article>
        </section>
    )
}