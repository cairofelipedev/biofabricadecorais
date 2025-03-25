import { Link } from '@inertiajs/react'
import style from './AreaProducts.module.scss'

export default function AreaProducts({ onePage }) {

    let onePageComponentStyle = ''
    if (onePage) {
        onePageComponentStyle = style.onepage
    }

    return (
        <section className={`${style.container} ${onePageComponentStyle}`}>
            {/* Section */}
            <div className={style.textArea2}>
                <img
                    src="./BANNER-06.jpg"
                />
                {/* <video src="https://static-media-cdn.xapobank.com/videos/homepage/homepage.webm?cache=1729783606613" autoPlay loop muted></video> */}

                <div className={style.iconDeco}>
                    <div className={style.iconArea}>
                        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_612_329)">
                                <path d="M5.57227 16.9999C11.8841 16.9999 17.0008 11.8832 17.0008 5.57129C17.0008 11.8832 22.1175 16.9999 28.4294 16.9999C22.1175 16.9999 17.0008 22.1166 17.0008 28.4285C17.0008 22.1166 11.8841 16.9999 5.57227 16.9999Z" fill="white" />
                                <path opacity="0.3" d="M33 17C33 25.8366 25.8366 33 17 33M33 17C33 8.16344 25.8366 1 17 1M33 17C33 12.5817 25.8366 9 17 9C8.16344 9 1 12.5817 1 17M33 17C33 21.4183 25.8366 25 17 25C8.16344 25 1 21.4183 1 17M17 33C8.16344 33 1 25.8366 1 17M17 33C21.4183 33 25 25.8366 25 17C25 8.16344 21.4183 1 17 1M17 33C12.5817 33 9 25.8366 9 17C9 8.16344 12.5817 1 17 1M17 1C8.16344 1 1 8.16344 1 17" stroke="white" />
                            </g>
                            <defs>
                                <clipPath id="clip0_612_329">
                                    <rect width="34" height="34" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                    </div>
                </div>

                <div className={style.textCapsule}>
                    {/* Title */}
                    <h1 className={style.title}>Conheça nossos produtos</h1>
                    <h1 className={style.title2}>E que são executados a partir de programas.</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Manejar ambientes recifais exige uma atuação multidisciplinar. Assim, executamos uma série de atividades que convergem para podermos aplicar nossa metodologia de restauração de ambientes recifais, considerando fatores ambientais, socioeconômicos e tecnológicos. Dentro desta perspectiva, buscamos conectar a restauração às demandas atuais da sociedade como uso de tecnologias, sistemas e afins e posicionar as atividades de restauração como algo que viabilize os negócios tradicionais e os ajudem a adotar novas práticas e perspectivas.
                    </p>
                    <p className={style.description2}>
                        Baseado no exposto, a Biofábrica de Corais possui 5 grandes categorias de produtos, nem todas estão comercialização. Cada categoria é composta por subprodutos. Abaixo é possível identificar esses produtos, e algumas peculiaridades sobre os mesmos.
                    </p>
                    {/* Plus Button */}
                    <div className={style.buttonsArea}>
                        <a href="/produtos" className={style.callToActionPrincipal}>
                            Saiba Mais
                            <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white" />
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
                        <a href="/projetos">
                            <p>Saiba Mais</p>
                            <div className={style.buttonArea}>
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black" />
                                </svg>
                            </div>
                        </a>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img src="./projetos.webp" loading="lazy" alt="" />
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
                        <a href="/turismoregenerativo">
                            <p>Conheça agora</p>
                            <div className={style.buttonArea}>
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black" />
                                </svg>
                            </div>
                        </a>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img loading="lazy" src="./turismo.webp" alt="" />
                </div>
            </article>
            {/* Section */}
            <article className={`${style.sectionProduct} ${style.three}`}>
                {/* Text Area */}
                <div className={`${style.textArea}`}>
                    <div className={style.number}></div>
                    <div className={style.text}>
                        <h1>Adote Corais e Apoie a Restauração Recifal</h1>
                        <p>
                            O programa Adoção de Corais é um dos destaques da Biofábrica de Corais, acelerando a transplantação e recuperação dos recifes. A iniciativa permite que pessoas e empresas de qualquer lugar do mundo se conectem e contribuam ativamente para a conservação marinha. <br />
                            Os tutores — sejam indivíduos ou organizações — podem personalizar sua jornada de adoção, alinhando a experiência aos seus objetivos e ampliando seu impacto ambiental.
                        </p>
                        <a href="/adote">
                            <p>Adote agora</p>
                            <div className={style.buttonArea}>
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black" />
                                </svg>
                            </div>
                        </a>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img loading="lazy" src="./adocao.jpg" alt="" />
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
                        <a href="/bfc-e-voce">
                            <p>Ver produtos</p>
                            <div className={style.buttonArea}>
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black" />
                                </svg>
                            </div>
                        </a>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img loading="lazy" src="./bfcevoce.webp" alt="" />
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
                        <a href="/educa-bio">
                            <p>Saiba mais</p>
                            <div className={style.buttonArea}>
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black" />
                                </svg>
                            </div>
                        </a>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img loading="lazy" src="./educabio.jpg" alt="" />
                </div>
            </article>
            <article className={`${style.sectionProduct} ${style.six}`}>

            </article>
        </section>
    )
}