import style from './Faq.module.scss'

export default function Faq() {
    return (
        <section className={style.container}>
            <div className={style.internalContainer}>
                <h2 className={style.titleSection}>FAQ</h2>
                <p className={style.subTitleSection}>Perguntas mais frequentes</p>
            </div>
        </section>
    )
}

export function cardPergunta() {
    return (
        <article>
            
        </article>
    )
}