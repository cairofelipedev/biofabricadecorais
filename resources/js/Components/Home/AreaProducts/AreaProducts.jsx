import { Link } from '@inertiajs/react'
import style from './AreaProducts.module.scss'

export default function AreaProducts() {
    return (
        <section className={style.container}>
            {/* Section */}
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
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff"/>
                            </svg>
                        </Link>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img src="https://coralgardeners.org/cdn/shop/files/8.jpg?v=1717768695&width=1000" alt="" />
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
                        <Link href="/turismo-regenrativo">
                            Conheça agora
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff"/>
                            </svg>
                        </Link>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img src="https://coralgardeners.org/cdn/shop/files/11.jpg?v=1717768695&width=1000" alt="" />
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
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff"/>
                            </svg>
                        </Link>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img  src="./bfcstore.jpg" alt="" />
                </div>
            </article>
            {/* Section */}
            <article className={`${style.sectionProduct} ${style.four}`}>
                {/* Text Area */}
                <div className={`${style.textArea}`}>
                    <div className={style.number}>04</div>
                    <div className={style.text}>
                        <h1>Projetos</h1>
                        <p>Linha de produtos destinada a aproximar a Biofábrica de Corais de entusiastas da startup e do seu propósito. </p>
                        <Link href="/loja">
                            Ver produtos
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff"/>
                            </svg>
                        </Link>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img  src="https://coralgardeners.org/cdn/shop/files/4_612c940f-7cb7-4ca5-8a02-7549314c7703.jpg?v=1717768456&width=1000" alt="" />
                </div>
            </article>
            {/* Section */}
            <article className={`${style.sectionProduct} ${style.five}`}>
                {/* Text Area */}
                <div className={`${style.textArea}`}>
                    <div className={style.number}>05</div>
                    <div className={style.text}>
                        <h1>Projetos</h1>
                        <p>Linha de produtos destinada a aproximar a Biofábrica de Corais de entusiastas da startup e do seu propósito. </p>
                        <Link href="/loja">
                            Ver produtos
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff"/>
                            </svg>
                        </Link>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img  src="https://coralgardeners.org/cdn/shop/files/5.jpg?v=1717768455&width=1000" alt="" />
                </div>
            </article>
            

            <article className={`${style.sectionProduct} ${style.six}`}>
                <svg className={style.icon} width="88" height="65" viewBox="0 0 88 65" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M29.6882 6.66169C37.5359 -1.37784 50.4642 -1.37782 58.3119 6.6617L81.8543 30.7797C94.2194 43.447 85.2444 64.75 67.5425 64.75H20.4576C2.75565 64.75 -6.2194 43.447 6.14569 30.7796L29.6882 6.66169Z" fill="#FDFDFD" />
                </svg>
            </article>
        </section>
    )
}