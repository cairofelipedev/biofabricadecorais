import { Link } from '@inertiajs/react'
import style from './AreaProducts.module.scss'

export default function AreaProducts() {
    return (
        <section className={style.container}>
            {/* Section */}
            <div className={style.textArea2}>
                <video src="./video/video1.mp4" autoPlay loop muted></video>

                <div className={style.textCapsule}>
                    {/* Title */}
                    <h1 className={style.title}>Manejar ambientes recifais exige uma atuação multidisciplinar.</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Assim, executamos uma série de atividades que convergem para podermos aplicar nossa metodologia de restauração de ambientes recifais, considerando fatores ambientais, socioeconômicos e tecnológicos.
                        <br /><br />
                        Dentro desta perspectiva, buscamos conectar a restauração às demandas atuais da sociedade como uso de tecnologias, sistemas e afins e posicionar as atividades de restauração como algo que viabilize os negócios tradicionais e os ajudem a adotar novas práticas e perspectivas.
                    </p>
                    {/* Plus Button */}
                    <div className={style.buttonsArea}>
                        <a href="/produtos" className={style.callToActionPrincipal}>
                            <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            <article className={`${style.sectionProduct} ${style.first}`}>
                {/* Text Area */}
                <div className={`${style.textArea}`}>
                    <div className={style.number}></div>
                    <div className={style.text}>
                        <h1>Projetos</h1>
                        <p>Frente de trabalho que foca na restauração de corais e sensibilização do público geral, via atividades de PDI, patrocínio e prestação de serviços.</p>
                        <Link href="/projetos">
                            Saiba mais
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff" />
                            </svg>
                        </Link>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img src="./BANNER-01.jpg" alt="" />
                </div>
            </article>

            {/* Section */}
            <article className={`${style.sectionProduct} ${style.second}`}>
                {/* Text Area */}
                <div className={`${style.textArea}`}>
                    <div className={style.number}></div>
                    <div className={style.text}>
                        <h1>Turismo Regenerativo</h1>
                        <p> Programa exclusivo no Brasil. Envolve a Biofábrica de Corais, a comunidade local e os turistas na restauração dos recifes de corais. Premiado no mercado do turismo, já contou com mais de 200 visitantes no cultivo de cerca de 2.000 corais em Porto de Galinhas (Ipojuca, PE) em uma jornada imersiva de sustentabilidade e impacto social. Possui, pelo menos 4 grupos de produtos turísticos, sendo a principal os produtos premium (imersivos), onde os turistas tornam-se cientistas por um dia.</p>
                        <Link href="/turismoregenerativo">
                            Conheça agora
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff" />
                            </svg>
                        </Link>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img src="./Scuba_03-1.jpg" alt="" />
                </div>
            </article>
            {/* Section */}
            <article className={`${style.sectionProduct} ${style.three}`}>
                {/* Text Area */}
                <div className={`${style.textArea}`}>
                    <div className={style.number}></div>
                    <div className={style.text}>
                        <h1>Adoção de corais</h1>
                        <p>A adoção de corais possui como premissa acelerar o programa de transplantação de corais BFC. E promove a conexão e o engajamento de pessoas de qualquer lugar do planeta com os recifes brasileiros. Conta com a tutela de pessoas físicas e jurídicas e a jornada de adoção pode ser personalizada de acordo com os objetivos de um dado parceiro.</p>
                        <Link href="/adote">
                            Adote agora
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff" />
                            </svg>
                        </Link>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img src="./BANNER-03.jpg" alt="" />
                </div>
            </article>
            {/* Section */}
            <article className={`${style.sectionProduct} ${style.four}`}>
                {/* Text Area */}
                <div className={`${style.textArea}`}>
                    <div className={style.number}></div>
                    <div className={style.text}>
                        <h1>BFC e Você</h1>
                        <p>Aproxima-se da Biofábrica de Corais e do seu propósito. Envolva-se nesta jornada onde a criatividade se transforma em um poderoso instrumento para apoiar e proteger os corais.</p>
                        <Link href="/loja">
                            Ver produtos
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff" />
                            </svg>
                        </Link>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img src="./bfcevoce.png" alt="" />
                </div>
            </article>
            {/* Section */}
            <article className={`${style.sectionProduct} ${style.five}`}>
                {/* Text Area */}
                <div className={`${style.textArea}`}>
                    <div className={style.number}></div>
                    <div className={style.text}>
                        <h1>Educa bio</h1>
                        <p>Participe deste programa destinado a difundir a cultura oceânica, emergência climática e a biodiversidade recifal.Atende diversos públicos e seu principal foco passa por oferecer ao  público a compreensão da cultura oceânica, dos ecossistemas recifais e do trabalho da BFC, por meio de oficinas, palestras, cursos, eventos e afins. </p>
                        <Link href="/">
                            Saiba mais
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff" />
                            </svg>
                        </Link>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img src="./20210614-Coralizar-Project-Pernambuco-Copyright-Luiza-Sampaio-WWF-Brazil-29-scaled-e1644364789695.jpg" alt="" />
                </div>
            </article>
            <article className={`${style.sectionProduct} ${style.six}`}>

            </article>
        </section>
    )
}