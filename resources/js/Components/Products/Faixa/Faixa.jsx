import style from './Faixa.module.scss'

export default function Faixa() {
    return (
        <section className={style.container}>
            <div className={style.internalContainer}>
                <div className={style.title}>
                    <h2>A Biofábrica desenvolve e opera uma série de produtos, processos e serviços que podem ser comercializados a partir de 3 contextos:</h2>
                </div>

                <div className={style.list}>
                    <div className={style.item}>
                        <p>Quando o ambiente recifal que vamos trabalahr está definindo e vamos viabilizar que o mesmo seja manejado</p>
                    </div>
                    <div className={style.item}>
                        <p>Quando o ambiente recifal não está definindo e vamos desenvolver tecnologias e processos, com foco em P&D que possam viabilizar que uma dada região ou espécie possa ser manejada</p>
                    </div>
                    <div className={style.item}>
                        <p>E em atividades correlatas, que viabilizam nossa atividade fim, restaurar corais</p>
                    </div>
                </div>
            </div>
        </section>
    )
}