import style from './Motodologia.module.scss'

export default function Metodologia() {
    return (
        <section className={style.container}>
            <div className={style.titleArea}>
                <h2>Metodologia BFC</h2>
                <p>Nossa metodologia é inspirada nos conceitos de metodologia ágil. Para sua aplicação completa, há 4 etapas</p>
            </div>

            <img src="./metodologia.png" alt="" />
            <div className={style.etapas}>
                <p><b>1 Etapa</b>: Buscamos entendr o ambiente recifal do ponto de vista biológico, mas também como a comunidade local se relaciona com o recife, e qual é seu entendimento sobre ele</p>
                <p><b>2 Etapa:</b> A partir dis dados obtidos na etapa anterior, propomos soluções biotecnológicas para realização de manejos com foco na resiliência ou na restauração. E focamos em aplicar as soluções que  demonstram viabilidade de aplicação em escala real, de forma integrada as atividades já executadas por  uma dada comunidade local.</p>
                <p><b>3 Etapa:</b> É realizar de forma concomitante com as demais, e se fortalece com base nos dados obtidos nas etapas 1 e 2. Assim, atuamos na articulação com a comunidade local e os órgãos regulamentadores para fazer com que as atividades de conservação sejam integradas ás atividades de conservação sejam integradas ás atividades econômicas da comunidade e posssibilita  que essa migração de atividade tenha sustentabilidade econômica </p>
                <p><b>4 Etapa:</b> E após essas ações, implementamos nosso programa de restauração, A partir da capacitação dos envolvidos na operacionalização das atividades, associados a realização de um conjunto de ações que garantem sustentabilidade da ação de manejo de um dado ambiente recifal.</p>
            </div>
        </section>
    )
}