import NavBar2 from '@/Components/Home/NavBar2/NavBar2'
import style from './Hero.module.scss'
import { Link } from '@inertiajs/react'

export default function HeroLoja() {
    return (
        <section className={style.container}>

            {/* Internal Conteiner */}
            <article className={style.internalContainer}>
                {/* <NavBar2 /> */}

                {/* Background Video */}
                <video className={style.videoBackground} 
                    src="./video/corais.mp4"
                    autoPlay='true'
                    loop='true'
                    muted='true'
                >  
                </video>

                {/* Hero Text */}
                <div className={style.heroTextArea}>
                    <h1>Adote um coral</h1>
                    <p>Você pode ajudar a Salvar os oceano junto conosco <br /> nesse jornada agora mesmo!</p>
                </div>

            </article>
        </section>
    )
}