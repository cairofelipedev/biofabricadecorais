import style from './Parceiros2.module.scss'

export default function Parceiros2() {
    return (
        <section className={style.conteiner}>
            {/* Image Area */}
            <div className={style.imageArea}>
                <img src="https://coralgardeners.org/cdn/shop/files/Copie-de-RBRN8684.jpg?v=1668680750&width=1000" alt="Imagem Parceiros" />

                <div className={style.decorator}></div>
            </div>

            {/* Text Area */}
            <div className={style.textArea}>
                {/* Counter */}
                <div className={`${style.counter} ${style.second}`}>04</div>
                <h2 className={style.titleSection}>Nossas Parceiras</h2>
                <p className={style.description}>Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade.</p>
                <a className={style.callToAction} href="">
                    <p>Todos os Parceiros</p>
                    <span className={style.iconArea}>
                        <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff"/>
                        </svg>
                    </span>
                </a>
            </div>
        </section>
    )
}