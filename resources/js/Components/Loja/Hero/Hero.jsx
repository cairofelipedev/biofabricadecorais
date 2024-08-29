import style from './Hero.module.scss'
import { Link } from '@inertiajs/react'
import BannersHome from '@/Components/Home/Hero/BannersHome'
export default function HeroLoja() {
    return (
        <>
            <section className={style.container}>
                {/* Internal Conteiner */}
                <article className={style.internalContainer}>

                    {/* Background Video */}
                    <video className={style.videoBackground}
                        src="./video/background.mp4"
                        autoPlay='true'
                        loop='true'
                    >
                    </video>

                    {/* Hero Text */}
                    <div className={style.heroTextArea}>
                        <h1>Loja</h1>
                        <p>Você pode ajudar a Salvar os oceano junto conosco <br /> nesse jornada agora mesmo!</p>
                    </div>

                </article>
            </section>
            <BannersHome />
        </>

    )
}