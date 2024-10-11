
import style from './Paceiros.module.scss'

export default function Parceiros({onePage}) {
    let onePageComponentStyle = ''
    if(onePage) {
        onePageComponentStyle = style.onepage
    }

    return (
        <div className={`${style.macroContainer} ${onePageComponentStyle}`}>
            <h1 className={style.sectionTitle}>Parceiros</h1>

            <section className={`${style.container}`}>
                <div className={style.iconArea}>
                    <img src="https://biofabricadecorais.com/wp-content/uploads/2022/03/coral-reef-2.svg" alt="" />
                </div>
                <h1 className={style.titleSection}>Instituições Incubadoras</h1>

                <div className={`${style.areaLogos}`}>
                    <div className={style.areaImage}>
                        <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/Fundacao-Grupo-Boticario-e1645048706421-768x184.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/UFPE-269x300.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/wwf-brasil-768x864.jpg.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                </div>
            </section>

            <section className={`${style.container} ${style}`}>
                <div className={style.iconArea}>
                    <img src="https://biofabricadecorais.com/wp-content/uploads/2022/03/medalhas-01.svg" alt="" />
                </div>
                <h1 className={style.titleSection}>Patrocinadores Colônia de Coral</h1>

                <div className={style.areaLogos}>
                    <div className={style.areaImage}>
                        <img src="https://biofabricadecorais.com/wp-content/uploads/2022/03/CNPq_v2017_rgb-300x92.png" alt="Funda;'ao Grupo Boticario" />
                    </div>
                </div>
            </section>

            <section className={`${style.container} ${style}`}>
                <div className={style.iconArea}>
                    <img src="https://biofabricadecorais.com/wp-content/uploads/2022/03/medalhas-02.svg" alt="" />
                </div>
                <h1 className={style.titleSection}>Patrocinadores Plânula de Coral</h1>

                <div className={style.areaLogos}>
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/uploads/2022/02/CAPES-768x711.png" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/Facepe-300x107.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/11/PgaCVB.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                </div>
            </section>

            <section className={`${style.container} ${style}`}>
                <div className={style.iconArea}>
                    <img src="https://biofabricadecorais.com/wp-content/uploads/2022/03/medalhas-03.svg" alt="" />
                </div>
                <h1 className={style.titleSection}>Parceiros Institucionais</h1>

                <div className={style.areaLogos}>
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/UFPA.jpg.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/UFRPE-Vertical-e1645051619156-183x300.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img src="https://biofabricadecorais.com/wp-content/uploads/2022/02/USP.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                </div>
            </section>

            <section className={`${style.container} ${style}`}>
                <h1 className={style.titleSection}>Anuência e Apoio</h1>

                <div className={style.areaLogos}>
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/ICMBIO-768x541.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/Prefeitura-Municipal-do-Ipojuca-300x300.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                </div>
            </section>

            <section className={`${style.container} ${style}`}>
                <h1 className={style.titleSection}>Parceiros Técnicos e Operacionais</h1>

                <div className={`${style.areaLogos}`}>
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/uploads/2022/02/marca-ajpg.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/Pitch-Biofabrica-de-Corais-768x432.jpg.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img  src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/33943408_1711952938882905_7843080495515566080_n-e1649894874258-768x194.jpg.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img  src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/ITCBIO.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/nautilus-lema-236x300.jpeg.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img  src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/LABENZ.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/03/GPA.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/03/LABPIER.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/03/LIM-em-png.png.webp" alt="Funda;'ao Grupo Boticario" />
                    </div>
                </div>
            </section>

            <section className={`${style.container} ${style}`}>
                <h1 className={style.titleSection}>Empreendimentos tutores</h1>

                <div className={style.areaLogos}>
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="https://biofabricadecorais.com/wp-content/uploads/2022/10/5a3bf4ae48694dbb9835e377307ce7d6.png" alt="Funda;'ao Grupo Boticario" />
                    </div>
                </div>
            </section>

        </div>
    )
}