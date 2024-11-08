
import style from './Paceiros.module.scss'

export default function Parceiros({onePage}) {
    let onePageComponentStyle = ''
    if(onePage) {
        onePageComponentStyle = style.onepage
    }

    return (
        <div className={`${style.macroContainer} ${onePageComponentStyle}`}>
            <div className={style.titleArea}>
                <div className={style.iconDecor}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M309 106c11.4-7 19-19.7 19-34c0-22.1-17.9-40-40-40s-40 17.9-40 40c0 14.4 7.6 27 19 34L209.7 220.6c-9.1 18.2-32.7 23.4-48.6 10.7L72 160c5-6.7 8-15 8-24c0-22.1-17.9-40-40-40S0 113.9 0 136s17.9 40 40 40c.2 0 .5 0 .7 0L86.4 427.4c5.5 30.4 32 52.6 63 52.6l277.2 0c30.9 0 57.4-22.1 63-52.6L535.3 176c.2 0 .5 0 .7 0c22.1 0 40-17.9 40-40s-17.9-40-40-40s-40 17.9-40 40c0 9 3 17.3 8 24l-89.1 71.3c-15.9 12.7-39.5 7.5-48.6-10.7L309 106z"/></svg>
                </div>
                <h1 className={style.sectionTitle}>Parceiros</h1>
                <p className={style.descript}>Confira todos os nossos parceiros</p>
            </div>

            <section className={`${style.container}`}>
                <div className={`${style.areaLogos}`}>
                    <div className={style.areaImage}>
                        <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/Fundacao-Grupo-Boticario-e1645048706421-768x184.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    {/* <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/UFPE-269x300.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div> */}
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/wwf-brasil-768x864.jpg.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="https://www.neoenergia.com/documents/107590/0/logo.svg/1192324a-0eec-3a97-3a68-900bf72197cc?version=1.0&t=1684246314344" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYJk_zONaewr4jdfJWZYiE4b7lwYBWzhGh_w&s" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img src="https://biofabricadecorais.com/wp-content/uploads/2022/03/CNPq_v2017_rgb-300x92.png" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    {/* <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/uploads/2022/02/CAPES-768x711.png" alt="Funda;'ao Grupo Boticario" />
                    </div> */}
                    <div className={style.areaImage}>
                        <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/Facepe-300x107.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/11/PgaCVB.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    {/* <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/UFPA.jpg.webp" alt="Funda;'ao Grupo Boticario" />
                    </div> */}
                    {/* <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/UFRPE-Vertical-e1645051619156-183x300.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div> */}
                    {/* <div className={style.areaImage}>
                        <img src="https://biofabricadecorais.com/wp-content/uploads/2022/02/USP.webp" alt="Funda;'ao Grupo Boticario" />
                    </div> */}
                    {/* <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/ICMBIO-768x541.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div> */}
                    {/* <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/Prefeitura-Municipal-do-Ipojuca-300x300.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div> */}
                    {/* <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/uploads/2022/02/marca-ajpg.webp" alt="Funda;'ao Grupo Boticario" />
                    </div> */}
                    {/* <div className={style.areaImage}>
                        <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/Pitch-Biofabrica-de-Corais-768x432.jpg.webp" alt="Funda;'ao Grupo Boticario" />
                    </div> */}
                    {/* <div className={style.areaImage}>
                        <img  src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/33943408_1711952938882905_7843080495515566080_n-e1649894874258-768x194.jpg.webp" alt="Funda;'ao Grupo Boticario" />
                    </div> */}
                    {/* <div className={style.areaImage}>
                        <img  src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/ITCBIO.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div> */}
                    {/* <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/nautilus-lema-236x300.jpeg.webp" alt="Funda;'ao Grupo Boticario" />
                    </div> */}
                    {/* <div className={style.areaImage}>
                        <img  src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/LABENZ.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div> */}
                    {/* <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/03/GPA.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div> */}
                    {/* <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/03/LABPIER.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div> */}
                    {/* <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/03/LIM-em-png.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div> */}
                    {/* <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/uploads/2022/10/5a3bf4ae48694dbb9835e377307ce7d6.png" alt="Funda;'ao Grupo Boticario" />
                    </div> */}
                </div>
            </section>

            <section className={style.videoContainer}>
                {/* Video Pareceiro 1 */}
                <div className={style.internalArea}>
                    <div className={style.videoArea}>

                        <div className={style.buttonPlay}>
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15 6.76795C16.3333 7.53775 16.3333 9.46225 15 10.2321L3.75 16.7272C2.41667 17.497 0.750001 16.5348 0.750001 14.9952L0.750002 2.00481C0.750002 0.465209 2.41667 -0.497042 3.75 0.272758L15 6.76795Z" fill="#2B4CC5"/>
                            </svg>
                        </div>
                        <video autoPlay muted loop src="./video/novovideo.mp4"></video>
                    </div>
                    <div className={style.areaInfo}>
                        <h2>Parceiro 1</h2>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages</p>
                        <a href="">
                            Assisitr agora
                            <div className={style.areaIcon}>
                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M15 6.76795C16.3333 7.53775 16.3333 9.46225 15 10.2321L3.75 16.7272C2.41667 17.497 0.750001 16.5348 0.750001 14.9952L0.750002 2.00481C0.750002 0.465209 2.41667 -0.497042 3.75 0.272758L15 6.76795Z" fill="#2B4CC5"/>
                                </svg>
                            </div>
                        </a>
                    </div>
                </div>
                
                {/* Video Pareceiro 1 */}
                <div className={style.internalArea}>
                    <div className={style.videoArea}>

                        <div className={style.buttonPlay}>
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15 6.76795C16.3333 7.53775 16.3333 9.46225 15 10.2321L3.75 16.7272C2.41667 17.497 0.750001 16.5348 0.750001 14.9952L0.750002 2.00481C0.750002 0.465209 2.41667 -0.497042 3.75 0.272758L15 6.76795Z" fill="#2B4CC5"/>
                            </svg>
                        </div>
                        <video autoPlay muted loop src="./video/novovideo.mp4"></video>
                    </div>
                    <div className={style.areaInfo}>
                        <h2>Parceiro 1</h2>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages</p>
                        <a href="">
                            Assisitr agora
                            <div className={style.areaIcon}>
                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M15 6.76795C16.3333 7.53775 16.3333 9.46225 15 10.2321L3.75 16.7272C2.41667 17.497 0.750001 16.5348 0.750001 14.9952L0.750002 2.00481C0.750002 0.465209 2.41667 -0.497042 3.75 0.272758L15 6.76795Z" fill="#2B4CC5"/>
                                </svg>
                            </div>
                        </a>
                    </div>
                </div>

                {/* Video Pareceiro 1 */}
                <div className={style.internalArea}>
                    <div className={style.videoArea}>

                        <div className={style.buttonPlay}>
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15 6.76795C16.3333 7.53775 16.3333 9.46225 15 10.2321L3.75 16.7272C2.41667 17.497 0.750001 16.5348 0.750001 14.9952L0.750002 2.00481C0.750002 0.465209 2.41667 -0.497042 3.75 0.272758L15 6.76795Z" fill="#2B4CC5"/>
                            </svg>
                        </div>
                        <video autoPlay muted loop src="./video/novovideo.mp4"></video>
                    </div>
                    <div className={style.areaInfo}>
                        <h2>Parceiro 1</h2>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages</p>
                        <a href="">
                            Assisitr agora
                            <div className={style.areaIcon}>
                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M15 6.76795C16.3333 7.53775 16.3333 9.46225 15 10.2321L3.75 16.7272C2.41667 17.497 0.750001 16.5348 0.750001 14.9952L0.750002 2.00481C0.750002 0.465209 2.41667 -0.497042 3.75 0.272758L15 6.76795Z" fill="#2B4CC5"/>
                                </svg>
                            </div>
                        </a>
                    </div>
                </div>
            </section>

        </div>
    )
}