import style from './Cases.module.scss'

export default function Cases({ noBenefts }) {

    return (
        <section className={`max-w-7xl mx-auto lg:py-32 py-12 lg:px-24 px-10`}>
            {/* Cases Area */}
            <article className={style.casesArea}>
                {/* Text Area */}
                <div className={style.textArea}>
                    <h1 className={style.title}>Unesco</h1>
                    <span className={style.date}>2021</span>
                    {/* Quote */}
                    <svg className={style.quote} width="55" height="63" viewBox="0 0 55 63" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 26.5781C0 18.4201 6.59263 11.8125 14.7321 11.8125H15.7143C17.8873 11.8125 19.6429 13.5721 19.6429 15.75C19.6429 17.9279 17.8873 19.6875 15.7143 19.6875H14.7321C10.9386 19.6875 7.85714 22.776 7.85714 26.5781V27.5625H15.7143C20.048 27.5625 23.5714 31.0939 23.5714 35.4375V43.3125C23.5714 47.6561 20.048 51.1875 15.7143 51.1875H7.85714C3.52344 51.1875 0 47.6561 0 43.3125V39.375V35.4375V26.5781ZM31.4286 26.5781C31.4286 18.4201 38.0212 11.8125 46.1607 11.8125H47.1429C49.3158 11.8125 51.0714 13.5721 51.0714 15.75C51.0714 17.9279 49.3158 19.6875 47.1429 19.6875H46.1607C42.3672 19.6875 39.2857 22.776 39.2857 26.5781V27.5625H47.1429C51.4766 27.5625 55 31.0939 55 35.4375V43.3125C55 47.6561 51.4766 51.1875 47.1429 51.1875H39.2857C34.952 51.1875 31.4286 47.6561 31.4286 43.3125V39.375V35.4375V26.5781Z" fill="#35BBED"/>
                    </svg>
                    <p>O oceano fornece alimento condições de vida para mais de 3 bilhões de pessoas. Ele também é responsável por 30 milhões de empregos diretos, gerando uma riqueza de U$ 3 trilhões por ano, Isso significa que o oceano poderia ser classificado, em termos econômicos, como a quinta economia do mundo </p>
                    {/* Buttons Area */}
                    <div className={style.buttonsArea}>
                        {/* Prev Button */}
                        <button className={style.prevButton} type="button">
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                            </svg>
                        </button>
                        {/* Next Button */}
                        <button className={style.nextButton} type="button">
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                            </svg>
                        </button>
                    </div>
                </div>
                
                {/* Image Area*/}
                <div className={style.imageArea}>
                    <img src="./case.png" alt="" />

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
            </article>
        </section>
    )
}