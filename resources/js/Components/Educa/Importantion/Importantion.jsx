import style from './Importantion.module.scss'

export function CardComunication({title, name, date, image, alt}) {
    return (
        <article className={style.card}>

            <div className={style.areaImage}>
                <img src={image} alt={alt} />
            </div>

            {/* <div className={style.areaInformation}>
                <h1>{title}</h1>
                <div className={style.areaSpans}>
                    <span className={style.name}>{name}</span>
                    <span>{date}</span>
                </div>
            </div> */}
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