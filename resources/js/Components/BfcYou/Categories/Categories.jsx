import style from './Categories.module.scss'

export default function Categories() {
    return (
        <section className={style.container}>
            <div className={style.iconDecor}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M0 80L0 229.5c0 17 6.7 33.3 18.7 45.3l176 176c25 25 65.5 25 90.5 0L418.7 317.3c25-25 25-65.5 0-90.5l-176-176c-12-12-28.3-18.7-45.3-18.7L48 32C21.5 32 0 53.5 0 80zm112 32a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"/></svg>
            </div>
            <h2 className={style.sectionTitle}>Categorias</h2>

            <div className={style.banners}>
                <a href='' className={style.containerCategoria}>
                    <div className={style.areaCategoria}>
                        <img src="https://foxton.vteximg.com.br/arquivos/ids/444008-1035-1553/705572_0069_1-CAMISA-ML-TECNOLOGICA-COLECAO.jpg?v=637533333259000000" alt="" />
                    </div>
                    <div className={style.verCategoria}>
                        Camisas
                        <div className={style.iconArea}>
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                            </svg>
                        </div>
                    </div>
                </a>
                <a href='#' className={style.containerCategoria}>
                    <div className={style.areaCategoria}>
                        <img src="https://foxton.vteximg.com.br/arquivos/ids/590962-500-750/710107_0184_2-BERMUDA-TRICOT-SNT-MICHEL.jpg?v=638621064618730000" alt="" />
                    </div>
                    <div className={style.verCategoria}>
                        Blusas
                        <div className={style.iconArea}>
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                            </svg>
                        </div>
                    </div>
                </a>
                <a href='#' className={style.containerCategoria}>
                    <div className={style.areaCategoria}>
                        <img src="https://foxton.vteximg.com.br/arquivos/ids/592129-500-750/710157_0013_2-MOCHILA-24H-FOXTON.jpg?v=638630703314700000" alt="" />
                    </div>
                    <div className={style.verCategoria}>
                        Mochilas
                        <div className={style.iconArea}>
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                            </svg>
                        </div>
                    </div>
                </a>
                <a href='#' className={style.containerCategoria}>
                    <div className={style.areaCategoria}>
                        <img src="https://foxton.vteximg.com.br/arquivos/ids/555144-500-750/704707_0013_1-PULSEIRA-COURO-URCA.jpg?v=638452728597670000" alt="" />
                    </div>
                    <div className={style.verCategoria}>
                        Pulseira
                        <div className={style.iconArea}>
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                            </svg>
                        </div>
                    </div>
                </a>
            </div>
        </section>
    )
}