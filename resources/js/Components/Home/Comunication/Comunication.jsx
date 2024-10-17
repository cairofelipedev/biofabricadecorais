import { Link } from '@inertiajs/react'
import style from './Comunication.module.scss'

export function CardComunication({ title, name, date, image, alt, onePage }) {

    let onePageCard = ''
    if(onePage) {
        onePageCard  = style.onepage
    }

    return (
        <article className={`${style.card} ${onePageCard}`}>

            <div className={style.areaImage}>
                <img src={image} alt={alt} />
                <a href="" className={style.linkButton}>
                    <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black" />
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

export default function Comunication({onePage}) {

    let onePageComponentStyle = ''
    if(onePage) {
        onePageComponentStyle = style.onepage
    }

    return (
        <div className={`${style.outContainer} ${onePageComponentStyle}`}>
            <div className={style.containerLine}>
                <svg className={style.line} width="706" height="506" viewBox="0 0 706 506" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 354C306 149 470.5 268.5 389.5 368.5C308.5 468.5 494 576 556 409C618 242 313 275.5 434.5 192C556 108.5 784.5 179.5 658.5 258.5C532.5 337.5 318 516 256 354C194 192 456.5 1.49977 513.5 10.9998" stroke="#2B4CC5" stroke-width="20" />
                </svg>
            </div>
            <section className={style.container}>
                {/* Text Area */}
                <div className={style.textArea}>
                    {/* <div className={`${style.counter} ${style.second}`}>05</div> */}
                    {/* Title */}
                    <h1 className={style.title}>Comunicação</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Nossa iniciativa tem ganhado destaque em diversas plataformas de comunicação, reafirmando nossa relevância e compromisso com a inovação. Confira onde já fomos referenciados e fique por dentro.
                        <br />
                    </p>
                    {/* Plus Button */}
                    <div className={style.buttonsArea}>
                        <a href="/imprensa" className={style.callToActionPrincipal}>
                            <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white"/>
                            </svg>
                        </a>
                    </div>
                </div>


                {/* Roll Container */}
                <div className={`${style.rollContainer} ${onePageComponentStyle}`}>
                    {/* Slide Container */}
                    <div className={`${style.SlideContainer} ${onePageComponentStyle}`}>

                        <CardComunication
                            image={'/noticia1.jpg'}
                            alt={'noticia 1'}
                            title={'How a town tethered to coral learned to save its reef — and itself'}
                            name={'Grist'}
                            date={'13/04/2022'}
                        />

                        <CardComunication
                            image={'/noticia2.jpg'}
                            alt={'noticia 2'}
                            title={'GoPro: Os Corais de Porto de Galinhas + Dicas de GoPro'}
                            name={'GoPro'}
                            date={'18/01/2022'}
                        />

                        <CardComunication
                            image={'/noticia3.jpg'}
                            alt={'noticia 3'}
                            title={'Corais são replantados em Porto de Galinhas em luta contra branqueamento'}
                            name={'Repórter Eco - TV Cultura'}
                            date={'24/10/2021'}
                        />

                        <CardComunication
                            image={'/noticia4.jpg'}
                            alt={'noticia 4'}
                            title={'海水温上昇によるサンゴ消失を、３Dプリンタが救う？！'}
                            name={'Pen Online Japão'}
                            date={'12/10/2021'}
                        />

                        <CardComunication
                            image={'/noticia5.jpg'}
                            alt={'noticia 5'}
                            title={'Pesquisadores utilizam impressoras 3D para auxiliar no processo de recuperação de corais em Porto de Galinhas'}
                            name={'G1 - TV Globo'}
                            date={'07/09/2021'}
                        />



                        <CardComunication
                            image={'/noticia1.jpg'}
                            alt={'noticia 1'}
                            title={'How a town tethered to coral learned to save its reef — and itself'}
                            name={'Grist'}
                            date={'13/04/2022'}
                            onePage={true}
                        />

                        <CardComunication
                            image={'/noticia2.jpg'}
                            alt={'noticia 2'}
                            title={'GoPro: Os Corais de Porto de Galinhas + Dicas de GoPro'}
                            name={'GoPro'}
                            date={'18/01/2022'}
                            onePage={true}
                        />

                        <CardComunication
                            image={'/noticia3.jpg'}
                            alt={'noticia 3'}
                            title={'Repórter Eco | 24/10/2021'}
                            name={'Repórter Eco - TV Cultura'}
                            date={'24/10/2021'}
                            onePage={true}
                        />

                        <CardComunication
                            image={'/noticia4.jpg'}
                            alt={'noticia 4'}
                            title={'海水温上昇によるサンゴ消失を、３Dプリンタが救う？！'}
                            name={'Pen Online Japão'}
                            date={'12/10/2021'}
                            onePage={true}
                        />

                        <CardComunication
                            image={'/noticia5.jpg'}
                            alt={'noticia 5'}
                            title={'Pesquisadores utilizam impressoras 3D para auxiliar no processo de recuperação de corais em Porto de Galinhas'}
                            name={'G1 - TV Globo'}
                            date={'07/09/2021'}
                            onePage={true}
                        />
                    </div>
                </div>
            </section>
        </div>
    )
}