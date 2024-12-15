import style from './Manejos.module.scss'

export default function Manejos() {
    return (
        <section className={style.container}>
            <h2>Com o manejos defindos, intoduzimos nossos programas de turismo e adoção.</h2>
        
            <div className={style.area}>
                <p>Nossa metodologia é inspirada nos conceitos de metologia ágil. Para sua aplicação  completa, há 4 etapas.</p>
            
                <div className={style.areaImage}>
                    <img src="./AreaManejo.png" alt="" />
                </div>
            </div>
        </section>
    )
}