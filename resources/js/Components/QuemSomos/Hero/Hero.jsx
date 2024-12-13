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
                    // src="https://static-media-cdn.xapobank.com/videos/homepage/homepage.webm?cache=1729783606613"
                    autoPlay='true'
                    loop='true'
                    muted='true'
                >
                </video>

                {/* Hero Text */}
                {/* <div className={style.heroTextArea}>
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
                </div> */}

                <div className={style.middleText}>
                    <h1>Quem somos?</h1>
                    <p className={style.description}>A Biofábrica de Corais é uma startup focada na restauração de ecossistemas recifais, nascida no Laboratório de Enzimologia Luiz Accioly (LABENZ), no Departamento de Bioquímica da Universidade Federal de Pernambuco.
                        <br />
                        <br />
                        Atuamos na geração de bens, produtos, processos e serviços, com foco na promoção de resiliência e na restauração recifal. A partir da realização de um conjunto de atividades ligadas ao manejo de corais e a áreas correlatas, que convergem para  aplicarmos nossa metodologia de restauração em ambientes recifais.
                        {/* <br /> */}
                        {/* <br /> */}
                        {/* A base de nossa abordagem é a metodologia Biofábrica de Corais de Manejo Recifal. Sua aplicação é  composta por 4 etapas: */}
                    </p>
                    <a href='#linhadotempo'>
                        <p>Ver mais</p>
                        <div className={style.buttonArea}>
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                            </svg>
                        </div>
                    </a>
                </div>

            </article>
        </section>
    )
}