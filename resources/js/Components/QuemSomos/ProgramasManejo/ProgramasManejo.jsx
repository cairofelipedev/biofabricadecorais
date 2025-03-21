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
                        <p>Georreferenciamento de colônias de coral</p>
                        <p>Diagnóstico ambiental do recife</p>

                    </div>
                </div>

                <div className={style.areaInfo}>
                    <h3>rograma de manejo de colônias de coral.</h3>
                    <div className={style.area}>
                        <img src="./manejo2.png" alt="" />
                        <p>Controle de predação e remoção de algas e sedimento</p>
                        <p>Monitoramento de colônias manejadas</p>
                    </div>
                </div>

                <div className={`${style.areaInfo} ${style.more}`}>
                    <h3>Programa de recuperação</h3>
                    <div className={style.gridAreas}>
                        <div className={style.area}>
                            <img src="./manejo3.png" alt="" />
                            <p>Montagem de ciclos de cultivo para transplantação</p>
                            <p>Monitoramento dos corais sob cultivo e transplantados</p>
                            <p>Manejo de inserção de enxertos em colônias doentes</p>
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
