import style from './Importantion.module.scss'

export function CardComunication({title, name, date, image, alt}) {
    return (
        <article className={style.card}>

            <div className={style.areaImage}>
                <img src={image} alt={alt} loading="lazy" />
                <a href="" className={style.linkButton}>
                    <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                    </svg>
                </a>
            </div>

            <div className={style.areaInformation}>
                <h1>{title}</h1>
                <div className={style.areaSpans}>
                    <span className={style.name}>{name}</span>
                    <span>{date}</span>
                </div>
            </div>
        </article>
    )
}

export default function Comunication() {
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
                    <h1 className={style.title}>Por que nosso trabalho é importante?</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  
                        <br /><br />
                        Segundo o IPCC (2022), estima-se que até 2050, 90% dos corais podem ser extintos, devido ao fenômeno de “branqueamento de corais”, que pode provocar mortalidade nos corais e é causado sobretudo pelo aquecimento global.
                    </p>
                    <div className={style.buttonsArea}>
                        <a href="/agendas-emergentes-e-politicas-publicas" className={style.callToActionPrincipal}>
                        Saiba mais
                            <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white"/>
                            </svg>
                        </a>
                    </div>
                </div>


                {/* Roll Container */}
                <div className={style.rollContainer}>
                    {/* Slide Container */}
                    <div className={style.SlideContainer}>

                        <CardComunication
                            image={'/importancia1.jpg'}
                            alt={'noticia 1'}
                            title={'Os corais do mundo estão sofrendo branqueamento. Entenda por que e o que isso significa para o futuro do oceano.'}
                            name={'ONU'}
                            date={'06/06/2024'}
                        />

                        <CardComunication
                            image={'/importancia2.jpg'}
                            alt={'noticia 2'}
                            title={'Brasil pode estar próximo de seu pior branqueamento de corais da história'}
                            name={'Exame'}
                            date={'24/04/2024'}
                        />

                        <CardComunication
                            image={'/importancia3.jpg'}
                            alt={'noticia 3'}
                            title={'Nova onda global de branqueamento de corais é sinal da morte dos oceanos?'}
                            name={'BBC NEWS'}
                            date={'17/04/2024'}
                        />

                        <CardComunication
                            image={'/importancia4.jpg'}
                            alt={'noticia 4'}
                            title={'O que é turismo regenerativo e quais são seus benefícios?'}
                            name={'National Geographic'}
                            date={'27/09/2022'}
                        />
                        
                        <CardComunication
                            image={'/importancia5.jpg'}
                            alt={'noticia 5'}
                            title={'Nova epidemia de branqueamento já atinge corais no Brasil '}
                            name={'Observatório do clima'}
                            date={'25/03/2024'}
                        />


                        
                        <CardComunication
                            image={'/importancia1.jpg'}
                            alt={'noticia 1'}
                            title={'Os corais do mundo estão sofrendo branqueamento. Entenda por que e o que isso significa para o futuro do oceano.'}
                            name={'ONU'}
                            date={'06/06/2024'}
                        />

                        <CardComunication
                            image={'/importancia2.jpg'}
                            alt={'noticia 2'}
                            title={'Brasil pode estar próximo de seu pior branqueamento de corais da história'}
                            name={'Exame'}
                            date={'24/04/2024'}
                        />

                        <CardComunication
                            image={'/importancia3.jpg'}
                            alt={'noticia 3'}
                            title={'Nova onda global de branqueamento de corais é sinal da morte dos oceanos?'}
                            name={'BBC NEWS'}
                            date={'17/04/2024'}
                        />

                        <CardComunication
                            image={'/importancia4.jpg'}
                            alt={'noticia 4'}
                            title={'O que é turismo regenerativo e quais são seus benefícios?'}
                            name={'National Geographic'}
                            date={'27/09/2022'}
                        />
                        
                        <CardComunication
                            image={'/importancia5.jpg'}
                            alt={'noticia 5'}
                            title={'Nova epidemia de branqueamento já atinge corais no Brasil '}
                            name={'Observatório do clima'}
                            date={'25/03/2024'}
                        />
                    </div>
                </div>
            </section>
        </div>
    )
}