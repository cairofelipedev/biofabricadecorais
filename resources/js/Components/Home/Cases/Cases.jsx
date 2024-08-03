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

                    
                </div>

                {/* Area Button */}
                <div className={style.areaButton}>
                    <span className={style.iconArea}>
                        <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white"/>
                        </svg>
                    </span>
                </div>
            </article>
        </section>
    )
}