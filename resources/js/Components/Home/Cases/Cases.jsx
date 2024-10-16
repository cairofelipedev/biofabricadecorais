import style from './Cases.module.scss'

export default function Cases({ noBenefts }) {

    return (
        <section className={`${style.container} max-w-7xl mx-auto lg:px-24 px-10`}>
            {/* Cases Area */}
            <article className={style.casesArea}>
                <img src="./map.jpg" alt="" />
                <div className={style.informationArea}>
                    <h1>POR QUE NOSSO TRABALHO É IMPORTANTE</h1>
                    <p>Os recifes de corais são fundamentais para a manutenção da biodiversidade, a proteção da costa e a promoção da economia, enquanto esses ecossistemas estão seriamente ameaçados devido às ações humanas e mudanças climáticas.</p>
                </div>
            </article>
            
        </section>
    )
}