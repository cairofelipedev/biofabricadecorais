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
                    src="./video/bfc2.mp4"
                    autoPlay='true'
                    loop='true'
                    muted='true'
                >
                </video>

                {/* Hero Text */}
                <div className={style.heroTextArea}>
                    <h1>Quem é a Biofábrica?</h1>
                    <p>
                        A Biofábrica de Corais é uma startup focada na restauração de ecossistemas recifais, nascida no Laboratório de Enzimologia Luiz Accioly (LABENZ), no Departamento de Bioquímica da Universidade Federal de Pernambuco. 
                        <br />
                        <br />
                        Atuamos na geração de bens, produtos, processos e serviços, com foco na promoção de resiliência e na restauração recifal. A partir da realização de um conjunto de atividades ligadas ao manejo de corais e a áreas correlatas, que convergem para  aplicarmos nossa metodologia de restauração em ambientes recifais.
                        <br />
                        <br />
                        A base de nossa abordagem é a metodologia Biofábrica de Corais de Manejo Recifal. Sua aplicação é  composta por 4 etapas:
                    </p>
                </div>

            </article>
        </section>
    )
}