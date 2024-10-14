import style from './Cases.module.scss'

export default function Cases({ noBenefts }) {

    return (
        <section className={`max-w-7xl mx-auto lg:px-24 px-10`}>
            {/* Cases Area */}
            <article className={style.casesArea}>
                {/* Image Area*/}
                <div className={style.imageArea}>
                    {/* <img src="./BANNER-05.jpg" alt="" /> */}
                    <video src="./video/bfc2.mp4" autoPlay muted loop></video>

                    {/* Button Play */}
                    <a href='https://www.youtube.com/watch?v=a4d01WdOS60&t=26s' className={style.buttonPlay}>
                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 6.76795C16.3333 7.53775 16.3333 9.46225 15 10.2321L3.75 16.7272C2.41667 17.497 0.750001 16.5348 0.750001 14.9952L0.750002 2.00481C0.750002 0.465209 2.41667 -0.497042 3.75 0.272758L15 6.76795Z" fill="#2B4CC5"/>
                        </svg>
                    </a> 
                </div>

                {/* Area Button */}
                <a href='https://www.youtube.com/watch?v=a4d01WdOS60&t=26s' className={style.areaButton}>
                    Assistir agora
                </a>
            </article>
            
        </section>
    )
}