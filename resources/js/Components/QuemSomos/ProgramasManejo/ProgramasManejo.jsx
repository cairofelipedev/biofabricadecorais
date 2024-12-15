import style from './ProgramasManejo.module.scss'

export default function ProgramasManejo() {
    return (
        <section className={style.container}>
            <h2>Programas de Manejo</h2>

            <div className={style.gridInfos}>
                
                <div className={style.areaInfo}>
                    <h3>Programa de Mapeamento e monitoramento</h3>
                    <div className={style.area}>
                        <img src="./universo1.png" alt="" />
                        <p>Mapeamento autônomo.</p>
                    </div>
                </div>
                
                <div className={style.areaInfo}>
                    <h3>Programa de Mapeamento e monitoramento</h3>
                    <div className={style.area}>
                        <img src="./universo1.png" alt="" />
                        <p>Manejo de limpeza de colônias enfermas.</p>
                    </div>
                </div>

                <div className={`${style.areaInfo} ${style.more}`}>
                    <h3>Programa de recuperação de colônias</h3>
                    <div className={style.gridAreas}>
                        <div className={style.area}>
                            <img src="./universo1.png" alt="" />
                            <p>Montagem dos ciclos de cultivo nos berçários
                                <br />
                                Montagem dos ciclos de cultivo nos pacotes de transplantação
                            </p>
                        </div>
                        <div className={style.area}>
                            <img src="./universo1.png" alt="" />
                            <p>Manejo de inserção de enxertos nas colônias enfermas</p>
                        </div>
                        <div className={style.area}>
                            <img src="./universo1.png" alt="" />
                            <p>Monitoramento das colônias, via mergulho</p>
                        </div>
                        <div className={style.area}>
                            <img src="./universo1.png" alt="" />
                            <p>Manejo de minitoramento e manutenção das colônias enfermas</p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}