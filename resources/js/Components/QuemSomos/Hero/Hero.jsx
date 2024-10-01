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
                        A Biofábrica de Corais (BFC) é uma startup de restauração de ecossistemas recifais.
                        <br />
                        <br />
                        Atua com o foco na geração de produtos, processos e serviços a partir do uso de ferramentas biotecnológicas e uma perspectiva multidisciplinar, integrada às perspectivas  e demandas das comunidades locais
                        <br />
                        <br />
                        Com a missão de salvar os corais, a startup realiza um  conjunto de atividades ligadas ao manejo de corais, educação ambiental e a áreas correlatas. De forma que essas atividades convirjam para  a aplicação da Metodologia Biofábrica de Corais de Restauração de ambientes recifais.
                    </p>
                    <h1>Por que nosso trabalho é importante</h1>
                    <p>
                        Atuar em prol dos recifes de corais é uma das ações mais urgentes e emergentes deste início deste século.
                        <br />
                        <br />
                        Os recifes de corais são fundamentais para a manutenção da biodiversidade, a proteção da costa e a promoção da economia, enquanto esses ecossistemas es   áticas.
                        <br />
                        <br />
                        Segundo o IPCC (2022), estima-se que até 2050, 90% dos corais podem ser extintos, devido ao fenômeno de “branqueamento de corais”, que pode provocar mortalidade nos corais e é causado sobretudo pelo aquecimento global.
                    </p>
                </div>

            </article>
        </section>
    )
}