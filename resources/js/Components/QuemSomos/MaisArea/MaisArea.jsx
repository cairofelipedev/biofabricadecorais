import style from './MaisArea.module.scss'

export default function MaisArea() {
    return (
        <div>
            <section className={style.container}>
                <div className={style.textArea}>
                    <h2>Estamos alinhados com os ODS (Objetivos de Desenvolvimento Sustentável) e agendas socioambientais emergentes</h2>
                </div>
                <div>
                    <img src="./ods.png" alt="" />
                    <img src="./ods2.png" alt="" />
                </div>
            </section>
        </div>
    )
}
