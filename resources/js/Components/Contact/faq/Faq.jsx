import style from './Faq.module.scss'

export default function Faq() {
    return (
        <section className={style.container}>
            <div className={style.internalContainer}>
                <h2 className={style.titleSection} id='faq'>FAQ</h2>
                <p className={style.subTitleSection}>Perguntas mais frequentes</p>

                <div className={style.areaPerguntas}>
                    <CardPergunta
                        number={'1'}
                        title={'Como posso fazer parte da equipe Biofábrica de Corais?'}
                        text={'O nosso processo seletivo para abertura de novas vagas para funcionários é realizado de acordo com a necessidade. Para saber quando as vagas serão abertas, siga as nossas redes sociais e acompanhe as nossas atualizações.'}
                    />
                    <CardPergunta
                        number={'2'}
                        title={'Posso me tornar um parceiro técnico ou operacional da Biofábrica de Corais?'}
                        text={'Sim, desde que corresponda a uma dessas categorias: Parceiro técnico – Laboratório, grupos de pesquisas, ONGs e similares, com atuação complementar a nossa área de atuação e que esteja disposto a desempenhar ações conjuntas conosco. Parceiro Operacional – Pessoa jurídica disposta a realizar atividades integradas conosco.'}
                    />
                    {/* <CardPergunta
                        title={'Porque deus é pai e não padrastro?'}
                        text={'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.'}
                    /> */}
                    <CardPergunta
                        number={'3'}
                        title={'Posso ser um voluntário da Biofábrica de Corais?'}
                        text={'Sim, você pode se tornar um voluntário na Biofábrica de Corais.'}
                    />
                </div>
            </div>
        </section>
    )
}
let cardNumber = 1;
export function CardPergunta({ title, text, number }) {
    return (
        <article className={style.cardPergunta}>
            <p className={style.number}>{number}</p>
            <div className={style.textArea}>
                <h1>{title}</h1>
                <p>{text}</p>
            </div>
        </article>
    )
}