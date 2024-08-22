import style from './Comunication.module.scss'

export default function Comunication() {
    return (
        <div className={style.outContainer}>
            <div className={style.containerLine}>
                <svg className={style.line} width="706" height="506" viewBox="0 0 706 506" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 354C306 149 470.5 268.5 389.5 368.5C308.5 468.5 494 576 556 409C618 242 313 275.5 434.5 192C556 108.5 784.5 179.5 658.5 258.5C532.5 337.5 318 516 256 354C194 192 456.5 1.49977 513.5 10.9998" stroke="#2B4CC5" stroke-width="20"/>
                </svg>
            </div>
            <section className={style.container}>
                {/* Text Area */}
                <div className={style.textArea}>
                <div className={`${style.counter} ${style.second}`}>05</div>
                    {/* Title */}
                    <h1 className={style.title}>Comunicação</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Somos uma startup de biotecnologia e restauração de ecossistemas recifais que atua com o foco em gerar produtos, processos e serviços que contribuam para a restauração e resiliência de corais.
                        <br /><br />
                        A Biofábrica de Corais desenvolve uma série de atividades que envolvem a educação ambiental e a utilização de ferramentas biotecnológicas para gerar processos e serviços que favoreçam a restauração dos recifes, através do cultivo de corais.
                    </p>
                    {/* Plus Button */}
                    <a href="" class={style.plusButton}>
                        <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white"/>
                        </svg>
                    </a>
                </div>


                {/* Roll Container */}
                <div className={style.rollContainer}>
                    {/* Slide Container */}
                    <div className={style.SlideContainer}>
                        {/* Card */}
                        <article className={style.card}>
                            <img src="/noticia1.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>How a town tethered to coral learned to save its reef — and itself</h1>
                                <div className={style.areaSpans}>
                                    <span className={style.name}>Grist</span>
                                    <span>13/04/2022</span>
                                </div>
                            </div>

                            <a href="" className={style.linkButton}>
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                                </svg>
                            </a>
                        </article>
                        {/* Card */}
                        <article className={style.card}>
                            <img src="/noticia2.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>GoPro: Os Corais de Porto de Galinhas + Dicas de GoPro</h1>
                                <div className={style.areaSpans}>
                                    <span className={style.name}>GoPro</span>
                                    <span>18/01/2022</span>
                                </div>
                            </div>

                            <a href="" className={style.linkButton}>
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                                </svg>
                            </a>
                        </article>
                        {/* Card */}
                        <article className={style.card}>
                            <img src="/noticia3.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>Repórter Eco | 24/10/2021</h1>
                                <div className={style.areaSpans}>
                                    <span className={style.name}>Repórter Eco - TV Cultura</span>
                                    <span>24/10/2021</span>
                                </div>
                            </div>

                            <a href="" className={style.linkButton}>
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                                </svg>
                            </a>
                        </article>
                        {/* Card */}
                        <article className={style.card}>
                            <img src="/noticia4.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>海水温上昇によるサンゴ消失を、３Dプリンタが救う？！</h1>
                                <div className={style.areaSpans}>
                                    <span className={style.name}>Pen Online Japão</span>
                                    <span>12/10/2021</span>
                                </div>
                            </div>

                            <a href="" className={style.linkButton}>
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                                </svg>
                            </a>
                        </article>
                        
                        {/* Card */}
                        <article className={style.card}>
                            <img src="/noticia5.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>Pesquisadores utilizam impressoras 3D para auxiliar no processo de recuperação de corais em Porto de Galinhas</h1>
                                <div className={style.areaSpans}>
                                    <span className={style.name}>G1 - TV Globo</span>
                                    <span>07/09/2021</span>
                                </div>
                            </div>

                            <a href="" className={style.linkButton}>
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                                </svg>
                            </a>
                        </article>


                        {/* Card */}
                        <article className={style.card}>
                            <img src="/noticia1.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>How a town tethered to coral learned to save its reef — and itself</h1>
                                <div className={style.areaSpans}>
                                    <span className={style.name}>Grist</span>
                                    <span>13/04/2022</span>
                                </div>
                            </div>

                            <a href="" className={style.linkButton}>
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                                </svg>
                            </a>
                        </article>
                        {/* Card */}
                        <article className={style.card}>
                            <img src="/noticia2.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>GoPro: Os Corais de Porto de Galinhas + Dicas de GoPro</h1>
                                <div className={style.areaSpans}>
                                    <span className={style.name}>GoPro</span>
                                    <span>18/01/2022</span>
                                </div>
                            </div>

                            <a href="" className={style.linkButton}>
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                                </svg>
                            </a>
                        </article>
                        {/* Card */}
                        <article className={style.card}>
                            <img src="/noticia3.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>Repórter Eco | 24/10/2021</h1>
                                <div className={style.areaSpans}>
                                    <span className={style.name}>Repórter Eco - TV Cultura</span>
                                    <span>24/10/2021</span>
                                </div>
                            </div>

                            <a href="" className={style.linkButton}>
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                                </svg>
                            </a>
                        </article>
                        {/* Card */}
                        <article className={style.card}>
                            <img src="/noticia4.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>海水温上昇によるサンゴ消失を、３Dプリンタが救う？！</h1>
                                <div className={style.areaSpans}>
                                    <span className={style.name}>Pen Online Japão</span>
                                    <span>12/10/2021</span>
                                </div>
                            </div>

                            <a href="" className={style.linkButton}>
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                                </svg>
                            </a>
                        </article>
                        
                        {/* Card */}
                        <article className={style.card}>
                            <img src="/noticia5.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>Pesquisadores utilizam impressoras 3D para auxiliar no processo de recuperação de corais em Porto de Galinhas</h1>
                                <div className={style.areaSpans}>
                                    <span className={style.name}>G1 - TV Globo</span>
                                    <span>07/09/2021</span>
                                </div>
                            </div>

                            <a href="" className={style.linkButton}>
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                                </svg>
                            </a>
                        </article>
                        
                    </div>
                </div>
            </section>
        </div>
    )
}