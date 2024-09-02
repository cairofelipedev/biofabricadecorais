import NavBar2 from '@/Components/Home/NavBar2/NavBar2'
import style from './Hero.module.scss'
import { Link } from '@inertiajs/react'

export default function HeroLoja() {
    return (
        <section className={style.container}>

            {/* Internal Conteiner */}
            <article className={style.internalContainer}>
                <NavBar2 />

                {/* Background Video */}
                <video className={style.videoBackground} 
                    src="./video/time.mp4"
                    autoPlay='true'
                    loop='true'
                    muted='true'
                >  
                </video>

                {/* Hero Text */}
                <div className={style.heroTextArea}>
                    <h1>Quem é a Biofábrica?</h1>
                    <p>
                        A Biofábrica de Corais (BFC) é uma startup de restauração de ecossistemas recifais.
                        <br />
                        <br />
                        Com a missão de salvar os corais, a startup realiza um  conjunto de atividades ligadas ao manejo de corais, educação ambiental e a áreas correlatas. De forma que essas atividades convirjam para  a aplicação da Metodologia Biofábrica de Corais de Restauração de ambientes recifais.
                    </p>
                </div>

            </article>
        </section>
    )
}