import style from './MaisArea.module.scss'

export default function MaisArea() {
    return (
        <section className={style.container}>
            <div className={style.textArea}>
                <h2>Estamos alinhados com os ODS (Objetivos de Desenvolvimento Sustentável) e agendas socioambientais emergentes</h2>
                <a href="">
                    Saiba mais
                    <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white" />
                    </svg>
                </a>
            </div>

            <div className={style.gridImage}>
                <img src="./agenda6.png" alt="" />
                <img src="./agenda7.png" alt="" />
                <img src="./agenda2.png" alt="" />
                <img src="./agenda1.png" alt="" />
                <img src="./esg.png" alt="" />
                <img className={style.min} src="./ciclo.png" alt="" />
            </div>
        </section>
    )
}
