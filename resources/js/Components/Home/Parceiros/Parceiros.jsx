import { Link } from '@inertiajs/react'
import style from './Parceiros.module.scss'

export default function Parceiros() {
    return (
        <section className={`${style.container} max-w-7xl mx-auto lg:px-24 px-10`}>
            <div className={style.contentArea}>

                {/* Counter */}
                {/* <div className={`${style.counter} ${style.second}`}>
                    04
                </div> */}
                <h2 className={style.sectionTitle}>Parceiros BFC</h2>
                <p className={style.subTitle}>Junte-se à
                    <span> Biofábrica</span>. e nos ajude a salvar corais. <br />
                    Conheça nossos parceiros e se inspire para sua iniciativa também fazer parte desta causa.</p>
            </div>
            {/* Gird Cards */}
            <Link href="/parceiros" className={style.gridCards}>
                <article className={style.principalCard}>
                    <img className={style.imageFlutuante} src="./megulhador.png" alt="" />
                    <img className={style.backgroundImageCard} src="./desvendandooscorais.jpg" alt="Imagem Parceiro" />
                    {/* <video autoPlay loop muted src="./video/novovideo2.mp4"></video> */}
                    {/* Area Text */}
                    <div className={style.areaText}>
                        <img src="./logoBoticario.png" alt="Logo Parceiro" />
                        <h1>Fundação Grupo Bóticario</h1>
                        <p>Seja uma parceiro da nossa causa e ajude o meio ambiente em prol de um futuro mais sustentável!</p>
                    </div>
                    <div className={style.numberCard}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M309 106c11.4-7 19-19.7 19-34c0-22.1-17.9-40-40-40s-40 17.9-40 40c0 14.4 7.6 27 19 34L209.7 220.6c-9.1 18.2-32.7 23.4-48.6 10.7L72 160c5-6.7 8-15 8-24c0-22.1-17.9-40-40-40S0 113.9 0 136s17.9 40 40 40c.2 0 .5 0 .7 0L86.4 427.4c5.5 30.4 32 52.6 63 52.6l277.2 0c30.9 0 57.4-22.1 63-52.6L535.3 176c.2 0 .5 0 .7 0c22.1 0 40-17.9 40-40s-17.9-40-40-40s-40 17.9-40 40c0 9 3 17.3 8 24l-89.1 71.3c-15.9 12.7-39.5 7.5-48.6-10.7L309 106z" /></svg>
                    </div>
                </article>

                <article className={style.minorCard}>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/ICMBIO-768x541.png.webp" alt="Imagem Parceiro" />
                    <div className={style.numberCard}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M309 106c11.4-7 19-19.7 19-34c0-22.1-17.9-40-40-40s-40 17.9-40 40c0 14.4 7.6 27 19 34L209.7 220.6c-9.1 18.2-32.7 23.4-48.6 10.7L72 160c5-6.7 8-15 8-24c0-22.1-17.9-40-40-40S0 113.9 0 136s17.9 40 40 40c.2 0 .5 0 .7 0L86.4 427.4c5.5 30.4 32 52.6 63 52.6l277.2 0c30.9 0 57.4-22.1 63-52.6L535.3 176c.2 0 .5 0 .7 0c22.1 0 40-17.9 40-40s-17.9-40-40-40s-40 17.9-40 40c0 9 3 17.3 8 24l-89.1 71.3c-15.9 12.7-39.5 7.5-48.6-10.7L309 106z" /></svg>
                    </div>
                </article>

                <article className={style.midCard}>
                    <img className={style.backgroundImageCard} src="./hqdefault.jpg" alt="Imagem Parceiro" />
                    {/* <video autoPlay loop src="./video/videobfc2.mp4"></video> */}
                    {/* <div className={style.numberCard}>3</div> */}
                </article>
            </Link>

            {/* <p className={style.textDescription}><b>Retorno</b>  em mídia espontânea até <b>20 vezes<br /> maior</b> que o valor investido na parceria</p> */}
            <div className={style.buttonsArea}>
                {/* call to action Principal */}
                <Link href="/projetos" className={style.callToActionPrincipal}>
                    Seja um parceiro
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" /></svg>
                </Link>
            </div>
        </section>
    )
}