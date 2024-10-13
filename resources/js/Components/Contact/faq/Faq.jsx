import style from './Faq.module.scss'

export default function Faq() {
    return (
        <section className={style.container}>
            <div className={style.internalContainer}>
                <h2 className={style.titleSection}>FAQ</h2>
                <p className={style.subTitleSection}>Perguntas mais frequentes</p>

                <div className={style.areaPerguntas}>
                    <CardPergunta 
                        title={'Porque deus é pai e não padrastro?'}
                        text={'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.'}
                    />
                    <CardPergunta 
                        title={'Porque deus é pai e não padrastro?'}
                        text={'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.'}
                    />
                    <CardPergunta 
                        title={'Porque deus é pai e não padrastro?'}
                        text={'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.'}
                    />
                    <CardPergunta 
                        title={'Porque deus é pai e não padrastro?'}
                        text={'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.'}
                    />
                </div>
            </div>
        </section>
    )
}

export function CardPergunta({title, text}) {
    return (
        <article className={style.cardPergunta}>
            <p className={style.number}>1</p>
            <div className={style.textArea}>
                <h1>{title}</h1>
                <p>{text}</p>
            </div>
        </article>
    )
}