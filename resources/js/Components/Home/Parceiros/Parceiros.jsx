import style from './Parceiros.module.scss'

export default function Parceiros() {
    return (
        <section className={`${style.container} max-w-7xl mx-auto lg:px-24 px-10`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clip-path="url(#clip0_151_122)">
                <path d="M16 9C18.7614 9 21 7.65685 21 6C21 4.34315 18.7614 3 16 3C13.2386 3 11 4.34315 11 6C11 7.65685 13.2386 9 16 9Z" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M11 6V10C11 11.657 13.239 13 16 13C18.761 13 21 11.657 21 10V6" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M11 10V14C11 15.657 13.239 17 16 17C18.761 17 21 15.657 21 14V10" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M11 14V18C11 19.657 13.239 21 16 21C18.761 21 21 19.657 21 18V14" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M7 9H4.5C4.10218 9 3.72064 9.15804 3.43934 9.43934C3.15804 9.72064 3 10.1022 3 10.5C3 10.8978 3.15804 11.2794 3.43934 11.5607C3.72064 11.842 4.10218 12 4.5 12H5.5C5.89782 12 6.27936 12.158 6.56066 12.4393C6.84196 12.7206 7 13.1022 7 13.5C7 13.8978 6.84196 14.2794 6.56066 14.5607C6.27936 14.842 5.89782 15 5.5 15H3" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M5 8V9M5 15V16V15Z" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </g>
                <defs>
                <clipPath id="clip0_151_122">
                <rect width="24" height="24" fill="white"/>
                </clipPath>
                </defs>
            </svg>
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
                {/* call to action Secondary */}
                <a href="" className={style.callToActionSecondary}>
                    Todos os parceiros
                </a>
            </div>
        </section>
    )
}