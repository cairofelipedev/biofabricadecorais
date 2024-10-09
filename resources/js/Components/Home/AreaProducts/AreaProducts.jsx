import { Link } from '@inertiajs/react'
import style from './AreaProducts.module.scss'

export default function AreaProducts() {
    return (
        <section className={style.container}>
            {/* Section */}
            <div className={style.textArea2}>
                {/* Title */}
                <h1 className={style.title}>Manejar ambientes recifais exige uma atuação multidisciplinar.
                </h1>
                {/* Description */}
                <p className={style.description}>
                    Assim, executamos uma série de atividades que convergem para podermos aplicar nossa metodologia de restauração de ambientes recifais, considerando fatores ambientais, socioeconômicos e tecnológicos.
                    <br /><br />
                    Dentro desta perspectiva, buscamos conectar a restauração às demandas atuais da sociedade como uso de tecnologias, sistemas e afins e posicionar as atividades de restauração como algo que viabilize os negócios tradicionais e os ajudem a adotar novas práticas e perspectivas.
                </p>
                {/* Plus Button */}
                <h1 className="text-xl">Conheça nossos produtos
                </h1>
            </div>

            <article className={`${style.sectionProduct} ${style.first}`}>
                {/* Text Area */}
                <div className={`${style.textArea}`}>
                    <div className={style.number}>01</div>
                    <div className={style.text}>
                        <h1>Adote um coral</h1>
                        <p>Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade.</p>
                        <Link href="/adote">
                            Adote agora
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff" />
                            </svg>
                        </Link>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img src="./BANNER-01.jpg" alt="" />
                </div>
            </article>

            {/* Section */}
            <article className={`${style.sectionProduct} ${style.second}`}>
                {/* Text Area */}
                <div className={`${style.textArea}`}>
                    <div className={style.number}>02</div>
                    <div className={style.text}>
                        <h1>Turismo Regenerativo</h1>
                        <p> Programa exclusivo no Brasil. Envolve a Biofábrica de Corais, a comunidade local e os turistas na restauração dos recifes de corais.</p>
                        <Link href="/turismoregenerativo">
                            Conheça agora
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff" />
                            </svg>
                        </Link>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img src="./Scuba_03-1.jpg" alt="" />
                </div>
            </article>
            {/* Section */}
            <article className={`${style.sectionProduct} ${style.three}`}>
                {/* Text Area */}
                <div className={`${style.textArea}`}>
                    <div className={style.number}>03</div>
                    <div className={style.text}>
                        <h1>BFC e Você</h1>
                        <p>Linha de produtos destinada a aproximar a Biofábrica de Corais de entusiastas da startup e do seu propósito. </p>
                        <Link href="/loja">
                            Ver produtos
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff" />
                            </svg>
                        </Link>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img src="./bfcevoce.png" alt="" />
                </div>
            </article>
            <article className={`${style.sectionProduct} ${style.six}`}>

            </article>
        </section>
    )
}