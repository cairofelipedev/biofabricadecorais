import style from './ProgramasManejo.module.scss'

export default function ProgramasManejo() {
    return (
        <section className={style.container}>
            <h2>Programas de Manejo</h2>

            <div className={style.gridInfos}>

                <div className={style.areaInfo}>
                    <h3>Programa de Mapeamento e Monitoramento</h3>
                    <div className={style.area}>
                        <img src="./manejo1.png" alt="" />
                        <p>Mapeamento autônomo.</p>
                    </div>
                </div>

                <div className={style.areaInfo}>
                    <h3>Programa de Limpeza de Colônias Enfermas</h3>
                    <div className={style.area}>
                        <img src="./manejo2.png" alt="" />
                        <p>Manejo de limpeza de colônias enfermas.</p>
                    </div>
                </div>

                <div className={`${style.areaInfo} ${style.more}`}>
                    <h3>Programa de Recuperação de Colônias</h3>
                    <div className={style.gridAreas}>
                        <div className={style.area}>
                            <img src="./manejo3.png" alt="" />
                            <p>Montagem dos ciclos de cultivo nos berçários e nos pacotes de transplantação.</p>
                        </div>
                        <div className={style.area}>
                            <img src="./manejo4.png" alt="" />
                            <p>Manejo de inserção de enxertos nas colônias enfermas.</p>
                        </div>
                        <div className={style.area}>
                            <img src="./manejo5.png" alt="" />
                            <p>Monitoramento das colônias, via mergulho.</p>
                        </div>
                        <div className={style.area}>
                            <img src="./manejo6.png" alt="" />
                            <p>Manejo de monitoramento e manutenção das colônias enfermas.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
