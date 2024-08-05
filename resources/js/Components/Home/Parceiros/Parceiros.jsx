import style from './Parceiros.module.scss'

export default function Parceiros() {
    return (
        <section className={`${style.container} max-w-7xl mx-auto lg:px-24 px-10`}>
            <h2 className={style.titleSection}>Parceirias</h2>

            {/* Gird Cards */}
            <div className={style.gridCards}>
                <article className={style.principalCard}>
                    <img className={style.backgroundImageCard} src="https://coralgardeners.org/cdn/shop/articles/FU-May.jpg?v=1661291120&width=1000" alt="Imagem Parceiro" />
                    {/* Area Text */}
                    <div className={style.areaText}>
                        <img src="./logoBoticario.png" alt="Logo Parceiro" />
                        <h1>Fundação Grupo Bóticario</h1>
                        <p>Seja uma parceiro da nossa causa e ajude o meio ambiente em prol de um futuro mais sustentável!</p>
                    </div>
                    <div className={style.numberCard}>1</div>
                </article>

                <article className={style.minorCard}>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/ICMBIO-768x541.png.webp" alt="Imagem Parceiro" />
                    <div className={style.numberCard}>2</div>
                </article> 

                <article className={style.midCard}>
                    <img className={style.backgroundImageCard}  src="https://cdn.shopify.com/s/files/1/0505/4663/9015/files/BT56298.jpg?v=1705585358" alt="Imagem Parceiro" />
                    {/* Area Text */}
                    <div className={style.areaText}>
                        <img src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="Logo Parceiro" />
                        <p>Seja uma parceiro da nossa causa e ajude o meio ambiente em prol de um futuro mais sustentável!</p>
                    </div>
                    <div className={style.numberCard}>3</div>
                </article>
            </div>

            <p className={style.textDescription}><b>Retorno</b>  em mídia espontânea até <b>20 vezes<br /> maior</b> que o valor investido na parceria</p>
            <div className={style.buttonsArea}>
                {/* call to action Principal */}
                <a href="" className={style.callToActionPrincipal}>
                    Seja um parceiro
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"/></svg>
                </a>
            </div>
        </section>
    )
}