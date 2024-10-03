import NavBar2 from '@/Components/Home/NavBar2/NavBar2'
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
                {/* <NavBar2 /> */}
                
                {/* Background Video */}
                <video className={style.videoBackground} 
                    src="./video/video2.mp4"
                    autoPlay='true'
                    loop='true'
                    muted='true'
                >  
                </video>

                {/* Hero Text */}
                <div className={style.heroTextArea}>
                    <h1>Biofábrica de Corais</h1>
                    <p>Uma startup de restauração de ecossistemas recifais. <br/>Atuamos com o foco em gerar bens, produtos, processos e serviços que contribuam para a reconstituição recifal.</p>
                </div>

            </article>
        </section>
    )
}