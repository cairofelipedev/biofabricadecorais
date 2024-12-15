import style from './Ambientes.module.module.scss'

export default function Ambientes() {
    return (
        <section className={style.container}>
            <h2>Dentro disso, precisamos de 3 ambientes nessários para a aplicação da metologia BFC</h2>

            <div className={style.gridContainer}>
                <div className={style.itemArea}>
                    <h3>Informacional/Virutal</h3>
                    <p>Ambiente que ajuda a controalr as ações e difundir os resultados obtidos em uma dada operação</p>
                
                    <img src="./ambientes1.png" alt="" />
                    <div className={style.flexArea}>
                        <div className={style.iconInfoArea}>
                            <p>Dashboard</p>
                        </div>
                        <div className={style.iconInfoArea}>
                            <p>Mídias sociais e convencionais</p>
                        </div>
                    </div>
                </div>

                <div className={style.itemArea}>
                    <h3>Área recifal</h3>
                    <p>Corresponde ao objeto da atividade fim Biofábrica, é onde a maioria das ações são realizadas</p>
                
                    <img src="./ambientes2.png" alt="" />
                    <div className={style.flexArea}>
                        <div className={style.iconInfoArea}>
                            <p>Área de mapeamento</p>
                        </div>
                        <div className={style.iconInfoArea}>
                            <p>Berçário (Fazenda)</p>
                        </div>
                        <div className={style.iconInfoArea}>
                            <p>Áreas de manejo (Transplantação ou recuperação de colônias)</p>
                        </div>
                    </div>
                </div>

                <div className={style.itemArea}>
                    <h3>Área de apoio</h3>
                    <p>Possibilita dar escala ás ações, apoio logístico das ações e difundir informações sobre a cultura oceânica</p>
                
                    <img src="./ambientes3.png" alt="" />
                    <div className={style.flexArea}>
                        <div className={style.iconInfoArea}>
                            <p>Berçário ex situ (Lab e outros)</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}