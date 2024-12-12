import style from './Carrosel.module.scss'

export function CardComunication({title, name, date, image, alt}) {
    return (
        <article className={style.card}>

            <div className={style.areaImage}>
                <img src={image} alt={alt} />
            </div>
        </article>
    )
}

export default function Carrosel() {
    return (
        <div className={style.outContainer}>
            <div className={style.containerLine}>
                <svg className={style.line} width="706" height="506" viewBox="0 0 706 506" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 354C306 149 470.5 268.5 389.5 368.5C308.5 468.5 494 576 556 409C618 242 313 275.5 434.5 192C556 108.5 784.5 179.5 658.5 258.5C532.5 337.5 318 516 256 354C194 192 456.5 1.49977 513.5 10.9998" stroke="#2B4CC5" stroke-width="20"/>
                </svg>
            </div>
            <section className={style.container}>
                {/* Text Area */}
                <div className={style.textArea}>
                {/* <div className={`${style.counter} ${style.second}`}>05</div> */}
                    {/* Title */}
                    <div className={style.iconDecor}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M80 160c0-35.3 28.7-64 64-64l32 0c35.3 0 64 28.7 64 64l0 3.6c0 21.8-11.1 42.1-29.4 53.8l-42.2 27.1c-25.2 16.2-40.4 44.1-40.4 74l0 1.4c0 17.7 14.3 32 32 32s32-14.3 32-32l0-1.4c0-8.2 4.2-15.8 11-20.2l42.2-27.1c36.6-23.6 58.8-64.1 58.8-107.7l0-3.6c0-70.7-57.3-128-128-128l-32 0C73.3 32 16 89.3 16 160c0 17.7 14.3 32 32 32s32-14.3 32-32zm80 320a40 40 0 1 0 0-80 40 40 0 1 0 0 80z"/></svg>
                    </div>
                    <h1 className={style.title}>Experiências</h1>
                </div>


                {/* Roll Container */}
                <div className={style.rollContainer}>
                    {/* Slide Container */}
                    <div className={style.SlideContainer}>

                        <CardComunication
                            image={'/images/carrosel/1.jpg'}
                        />

                        <CardComunication
                            image={'/images/carrosel/2.jpg'}
                        />

                        <CardComunication
                            image={'/images/carrosel/3.jpg'}
                        />

                        <CardComunication
                            image={'/images/carrosel/4.jpg'}
                        />
                        
                        <CardComunication
                            image={'/images/carrosel/5.jpg'}
                        />


                        
                        <CardComunication
                            image={'/images/carrosel/1.jpg'}
                        />

                        <CardComunication
                            image={'/images/carrosel/2.jpg'}
                        />

                        <CardComunication
                            image={'/images/carrosel/3.jpg'}
                        />

                        <CardComunication
                            image={'/images/carrosel/4.jpg'}
                        />
                        
                        <CardComunication
                            image={'/images/carrosel/5.jpg'}
                        />  
                    </div>
                </div>
            </section>
        </div>
    )
}