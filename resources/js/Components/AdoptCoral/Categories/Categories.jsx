import style from './Categories.module.scss'

export default function Categories() {
    return (
        <section className={style.container}>
            <div className={style.iconDecor}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M0 80L0 229.5c0 17 6.7 33.3 18.7 45.3l176 176c25 25 65.5 25 90.5 0L418.7 317.3c25-25 25-65.5 0-90.5l-176-176c-12-12-28.3-18.7-45.3-18.7L48 32C21.5 32 0 53.5 0 80zm112 32a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"/></svg>
            </div>
            <h2 className={style.sectionTitle}>Lista de Espécies</h2>

            <div className={style.banners}>
                <a href='' className={style.containerCategoria}>
                    <div className={style.areaCategoria}>
                        <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/03/Recifes-de-Coral-scaled-e1647004046875.jpg.webp" alt="" />
                    </div>
                    <div className={style.verCategoria}>
                        <span className='italic'>Millepora alcicornis (Coral-de-Fogo)</span>
                        <div className={style.iconArea}>
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                            </svg>
                        </div>
                    </div>
                    <p>Esse é o período em que o coral ficará saudável para ser transplantado e voltar ao ambiente natural.</p>
                </a>

                <a href='#' className={style.containerCategoria}>
                    <div className={style.areaCategoria}>
                        <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/03/Recifes-de-Coral-scaled-e1647004046875.jpg.webp" alt="" />
                    </div>
                    <div className={style.verCategoria}>
                    <span className='italic'>Millepora alcicornis (Coral-de-Fogo)</span>
                        <div className={style.iconArea}>
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                            </svg>
                        </div>
                    </div>
                    <p>Esse é o período em que o coral ficará saudável para ser transplantado e voltar ao ambiente natural.</p>
                </a>
                <a href='#' className={style.containerCategoria}>
                    <div className={style.areaCategoria}>
                        <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/03/Recifes-de-Coral-scaled-e1647004046875.jpg.webp" alt="" />
                    </div>
                    <div className={style.verCategoria}>
                    <span className='italic'>Millepora alcicornis (Coral-de-Fogo)</span>
                        <div className={style.iconArea}>
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                            </svg>
                        </div>
                    </div>
                    <p>Esse é o período em que o coral ficará saudável para ser transplantado e voltar ao ambiente natural.</p>
                </a>
            </div>
        </section>
    )
}