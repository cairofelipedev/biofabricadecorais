import style from './Manejos.module.scss'

export default function Manejos() {
    return (
        <section className={style.container}>
            <h2>Com os manejos definidos, introduzimos nossos programas de turismo e adoção.</h2>

            <div className={style.area}>
                <p>Nossa metodologia é inspirada nos conceitos de metodologia ágil. Para a aplicação completa, seguimos 4 etapas.</p>

                <div className={style.areaImage}>
                    <img src="./AreaManejo.png" alt="" />
                </div>
            </div>
        </section>
    )
}
