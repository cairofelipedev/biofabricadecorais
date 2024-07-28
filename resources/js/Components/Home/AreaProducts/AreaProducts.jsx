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
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img src="https://coralgardeners.org/cdn/shop/files/6.jpg?v=1717768456&width=1000" alt="" />
                </div>
            </article>

            {/* Section */}
            <article className={`${style.sectionProduct} ${style.second}`}>
                {/* Text Area */}
                <div className={`${style.textArea}`}>
                    <div className={style.number}>02</div>
                    <div className={style.text}>
                        <h1>Turismo Regenerativo</h1>
                        <p>Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade.</p>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img src="https://coralgardeners.org/cdn/shop/articles/FU-May.jpg?v=1661291120&width=1000" alt="" />
                </div>
            </article>
            {/* Section */}
            <article className={`${style.sectionProduct} ${style.three}`}>
                {/* Text Area */}
                <div className={`${style.textArea}`}>
                    <div className={style.number}>03</div>
                    <div className={style.text}>
                        <h1>Adote um coral</h1>
                        <p>Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade.</p>
                    </div>
                </div>
                {/* Image Area */}
                <div className={style.imageArea}>
                    <div className={style.gradient}></div>
                    <img src="https://coralgardeners.org/cdn/shop/files/4_612c940f-7cb7-4ca5-8a02-7549314c7703.jpg?v=1717768456&width=1000" alt="" />
                </div>
            </article>

            <article className={`${style.sectionProduct} ${style.four}`}>
                <svg className={style.icon} width="88" height="65" viewBox="0 0 88 65" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M29.6882 6.66169C37.5359 -1.37784 50.4642 -1.37782 58.3119 6.6617L81.8543 30.7797C94.2194 43.447 85.2444 64.75 67.5425 64.75H20.4576C2.75565 64.75 -6.2194 43.447 6.14569 30.7796L29.6882 6.66169Z" fill="#FDFDFD"/>
                </svg>
            </article>
        </section>
    )
}