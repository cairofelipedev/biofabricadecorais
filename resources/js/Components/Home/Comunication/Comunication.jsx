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
                            <img src="https://f.i.uol.com.br/fotografia/2023/08/25/169299396464e909ac19018_1692993964_3x2_md.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>Jessíca Donato</h1>
                                <div className={style.areaSpans}>
                                    <span>Medica</span>
                                    <span>47 anos</span>
                                </div>
                            </div>
                        </article>
                        {/* Card */}
                        <article className={style.card}>
                            <img src="https://www.cartacapital.com.br/wp-content/uploads/2019/11/cancerdemama-mulheres.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>Dora Medeiros</h1>
                                <div className={style.areaSpans}>
                                    <span>Professora</span>
                                    <span>47 anos</span>
                                </div>
                            </div>
                        </article>
                        {/* Card */}
                        <article className={style.card}>
                            <img src="https://assets-blog.pagseguro.uol.com.br/wp-content/2022/08/Auxilio-Taxista.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>Jorge Medeiros</h1>
                                <div className={style.areaSpans}>
                                    <span>Mecanico</span>
                                    <span>25 anos</span>
                                </div>
                            </div>
                        </article>
                        {/* Card */}
                        <article className={style.card}>
                            <img src="https://static.ndmais.com.br/2023/11/pedreiro-brincalhao-600x800.png" alt="" />

                            <div className={style.areaInformation}>
                                <h1>Dona Maria do Socorro</h1>
                                <div className={style.areaSpans}>
                                    <span>Designer</span>
                                    <span>47 anos</span>
                                </div>
                            </div>
                        </article>
                        
                        {/* Card */}
                        <article className={style.card}>
                            <img src="https://www.camara.leg.br/midias/image/2023/10/img20231026113029739-768x473.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>Dona Maria do Socorro</h1>
                                <div className={style.areaSpans}>
                                    <span>Designer</span>
                                    <span>47 anos</span>
                                </div>
                            </div>
                        </article>

                        {/* Card */}
                        <article className={style.card}>
                            <img src="https://f.i.uol.com.br/fotografia/2023/08/25/169299396464e909ac19018_1692993964_3x2_md.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>Jessíca Donato</h1>
                                <div className={style.areaSpans}>
                                    <span>Medica</span>
                                    <span>47 anos</span>
                                </div>
                            </div>
                        </article>
                        {/* Card */}
                        <article className={style.card}>
                            <img src="https://www.cartacapital.com.br/wp-content/uploads/2019/11/cancerdemama-mulheres.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>Dora Medeiros</h1>
                                <div className={style.areaSpans}>
                                    <span>Professora</span>
                                    <span>47 anos</span>
                                </div>
                            </div>
                        </article>
                        {/* Card */}
                        <article className={style.card}>
                            <img src="https://assets-blog.pagseguro.uol.com.br/wp-content/2022/08/Auxilio-Taxista.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>Jorge Medeiros</h1>
                                <div className={style.areaSpans}>
                                    <span>Mecanico</span>
                                    <span>25 anos</span>
                                </div>
                            </div>
                        </article>
                        {/* Card */}
                        <article className={style.card}>
                            <img src="https://static.ndmais.com.br/2023/11/pedreiro-brincalhao-600x800.png" alt="" />

                            <div className={style.areaInformation}>
                                <h1>Dona Maria do Socorro</h1>
                                <div className={style.areaSpans}>
                                    <span>Designer</span>
                                    <span>47 anos</span>
                                </div>
                            </div>
                        </article>
                        {/* Card */}
                        <article className={style.card}>
                            <img src="https://www.camara.leg.br/midias/image/2023/10/img20231026113029739-768x473.jpg" alt="" />

                            <div className={style.areaInformation}>
                                <h1>Dona Maria do Socorro</h1>
                                <div className={style.areaSpans}>
                                    <span>Designer</span>
                                    <span>47 anos</span>
                                </div>
                            </div>
                        </article>

                    </div>
                </div>
            </section>
        </div>
    )
}