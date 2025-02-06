import style from './Motodologia.module.scss'

export default function Metodologia() {
    return (
        <section className={style.container}>
            <div className={style.titleArea}>
                <h2>Metodologia BFC</h2>
                <p>Nossa metodologia é inspirada nos conceitos de metodologia ágil. Para sua aplicação completa, há 4 etapas:</p>
            </div>

            <img src="./metodologia.png" alt="" />
            <div className={style.etapas}>
                <p><b>1ª Etapa:</b> Buscamos entender o ambiente recifal do ponto de vista biológico, mas também como a comunidade local se relaciona com o recife e qual é seu entendimento sobre ele.</p>

                <p><b>2ª Etapa:</b> A partir dos dados obtidos na etapa anterior, propomos soluções biotecnológicas para a realização de manejos focados na resiliência ou na restauração. Focamos em aplicar as soluções que demonstram viabilidade em escala real, de forma integrada às atividades já executadas por uma dada comunidade local.</p>

                <p><b>3ª Etapa:</b> Realizada de forma concomitante com as demais, fortalecendo-se com base nos dados obtidos nas etapas 1 e 2. Atuamos na articulação com a comunidade local e os órgãos regulamentadores para que as atividades de conservação sejam integradas às atividades econômicas da comunidade, possibilitando que essa migração de atividade tenha sustentabilidade econômica.</p>

                <p><b>4ª Etapa:</b> Após essas ações, implementamos nosso programa de restauração, a partir da capacitação dos envolvidos na operacionalização das atividades, associadas à realização de um conjunto de ações que garantem a sustentabilidade do manejo de um dado ambiente recifal.</p>
            </div>
        </section>
    )
}