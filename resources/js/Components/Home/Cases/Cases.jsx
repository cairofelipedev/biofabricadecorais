import style from './Cases.module.scss'

export default function Cases({ noBenefts }) {

    return (
        <section className={`max-w-7xl mx-auto lg:px-24 px-10`}>
            {/* Cases Area */}
            <article className={style.casesArea}>
                
                {/* Image Area*/}
                <div className={style.imageArea}>
                    <img src="https://coralgardeners.org/cdn/shop/files/9.jpg?v=1717768694&width=1000" alt="" />

                    {/* Button Play */}
                    <button className={style.buttonPlay}>
                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 6.76795C16.3333 7.53775 16.3333 9.46225 15 10.2321L3.75 16.7272C2.41667 17.497 0.750001 16.5348 0.750001 14.9952L0.750002 2.00481C0.750002 0.465209 2.41667 -0.497042 3.75 0.272758L15 6.76795Z" fill="#2B4CC5"/>
                        </svg>
                    </button>

                    {/* Elipse Blue */}
                    <svg className={style.elipseBlue} width="116" height="116" viewBox="0 0 116 116" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="58" cy="58" r="58" fill="#35BBED"/>
                    </svg>

                    {/* Lines */}
                    <svg className={style.lines} width="26" height="61" viewBox="0 0 26 61" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect y="13" width="4.94218" height="48" rx="2.47109" fill="#0049C4"/>
                        <rect x="11.1221" y="7" width="4.94218" height="48" rx="2.47109" fill="#0049C4"/>
                        <rect x="22.2402" width="3.70664" height="48" rx="1.85332" fill="#0049C4"/>
                    </svg>
                </div>

                {/* Area Button */}
                <div className={style.areaButton}>
                    Adote um coral
                    <span className={style.iconArea}>
                        <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                        </svg>
                    </span>
                </div>
            </article>
        </section>
    )
}