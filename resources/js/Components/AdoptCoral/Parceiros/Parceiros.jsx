
import style from './Paceiros.module.scss'

export default function Parceiros({ onePage }) {
    let onePageComponentStyle = ''
    if (onePage) {
        onePageComponentStyle = style.onepage
    }

    return (
        <div className={`${style.macroContainer} ${onePageComponentStyle}`}>
            <div className={style.titleArea}>
                <div className={style.iconDecor}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M309 106c11.4-7 19-19.7 19-34c0-22.1-17.9-40-40-40s-40 17.9-40 40c0 14.4 7.6 27 19 34L209.7 220.6c-9.1 18.2-32.7 23.4-48.6 10.7L72 160c5-6.7 8-15 8-24c0-22.1-17.9-40-40-40S0 113.9 0 136s17.9 40 40 40c.2 0 .5 0 .7 0L86.4 427.4c5.5 30.4 32 52.6 63 52.6l277.2 0c30.9 0 57.4-22.1 63-52.6L535.3 176c.2 0 .5 0 .7 0c22.1 0 40-17.9 40-40s-17.9-40-40-40s-40 17.9-40 40c0 9 3 17.3 8 24l-89.1 71.3c-15.9 12.7-39.5 7.5-48.6-10.7L309 106z" /></svg>
                </div>
                <h1 className={style.sectionTitle}>Patrocinadores e parceiros desta causa</h1>
                <p className={style.descript}>Confira todos os nossos parceiros</p>
            </div>

            <section className={`${style.container}`}>
                <div className={`${style.areaLogos}`}>
                    <div className={style.areaImage}>
                        <img src="./icons-parceiros/wwf_logo_large_rgb_72dpi.jpg" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="https://www.google.com/s2/favicons?sz=128&domain=fundacaogrupoboticario.org.br" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="./icons-parceiros/cnpq.jpg" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img className={style.retrato} src="https://www.neoenergia.com/documents/107590/0/logo.svg/1192324a-0eec-3a97-3a68-900bf72197cc?version=1.0&t=1684246314344" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img src="./icons-parceiros/facepe.png" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYJk_zONaewr4jdfJWZYiE4b7lwYBWzhGh_w&s" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className="">
                        <img src="./icons-parceiros/serrapilheira_logo.png" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img src="./icons-parceiros/embratur.png" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img src="./icons-parceiros/amarante.png" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img src="./icons-parceiros/Sebrae.svg" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img src="./icons-parceiros/porto-de-galinhas.png" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className={style.areaImage}>
                        <img src="./icons-parceiros/logic-logo.jpg" alt="Funda;'ao Grupo Boticario" />
                    </div>
                    <div className="w-1/4">
                        <img src="./icons-parceiros/Uber-logo.png" alt="Funda;'ao Grupo Boticario" />
                    </div>
                </div>
            </section>

        </div>
    )
}