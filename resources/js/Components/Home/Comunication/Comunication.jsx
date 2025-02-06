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
                <img src={image} alt={alt} loading="lazy" />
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
                    <div className={style.iconDecor}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M480 32c0-12.9-7.8-24.6-19.8-29.6s-25.7-2.2-34.9 6.9L381.7 53c-48 48-113.1 75-181 75l-8.7 0-32 0-96 0c-35.3 0-64 28.7-64 64l0 96c0 35.3 28.7 64 64 64l0 128c0 17.7 14.3 32 32 32l64 0c17.7 0 32-14.3 32-32l0-128 8.7 0c67.9 0 133 27 181 75l43.6 43.6c9.2 9.2 22.9 11.9 34.9 6.9s19.8-16.6 19.8-29.6l0-147.6c18.6-8.8 32-32.5 32-60.4s-13.4-51.6-32-60.4L480 32zm-64 76.7L416 240l0 131.3C357.2 317.8 280.5 288 200.7 288l-8.7 0 0-96 8.7 0c79.8 0 156.5-29.8 215.3-83.3z"/></svg>
                    </div>
                    <h1 className={style.title}>Comunicação</h1>
                    <h1 className={style.titleOnePage}>Imprensa</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Nossa iniciativa tem ganhado destaque em diversas plataformas de comunicação, reafirmando nossa relevância e compromisso com a inovação. Confira onde já fomos referenciados e fique por dentro.
                        <br />
                    </p>
                    <p className={style.descriptionOnePage}>Conheça um pouco mais o trabalho da Biofábrica de Corais e o que tem sido destaque pela imprensa</p>
                    {/* Plus Button */}
                    <div className={style.buttonsArea}>
                        <a href="/imprensa" className={style.callToActionPrincipal}>
                            <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white"/>
                            </svg>
                        </a>
                    </div>
                    {/* Plus Button */}
                    <div className={style.buttonsAreaOnePage}>
                        <a href="/imprensa" className={style.callToActionPrincipal}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>
                            Fale Conosco
                        </a>
                        <a href="/contato" className={`${style.callToActionPrincipal} ${style.linkedin}`}>
                            Contato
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
                            title={'Corais são replantados em Porto de Galinhas em luta contra branqueamento'}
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