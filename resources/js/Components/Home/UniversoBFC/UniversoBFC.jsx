import { useRef } from 'react'
import style from './UniversoBFC.module.scss'

export default function UniversoBFC() {

    return (
        <section className={`${style.container} mx-auto max-w-7xl`}>
            <Gridspot
                classe={style.first}
                text={'Agendas de sustentabilidade aderentes ao nosso trabalho'}
                image={'./universo2.jpg'}
                alt={'Image Spot'}
                href={'/agendas-emergentes-e-politicas-publicas'} // Adicionando o link
            />
            <Gridspot
                classe={style.second}
                text={'Faça parte'}
                image={'./20210614-Coralizar-Project-Pernambuco-Copyright-Luiza-Sampaio-WWF-Brazil-29-scaled-e1644364789695.jpg'}
                alt={'Image Spot'}
                href={'/contato'} // Adicionando o link
            />
            <Gridspot
                classe={style.third}
                text={'Linha do Tempo'}
                image={'./parceiros1.png'}
                alt={'Image Spot'}
                href={'/quem-somos#linhadotempo'} // Adicionando o link
            />
            <Gridspot
                classe={style.four}
                text={'Contribuições tecnocientíficas'}
                image={'./universo1.png'}
                alt={'Image Spot'}
                href={'/'} // Adicionando o link
            />
            <Gridspot
                classe={style.five}
                text={'Blog'}
                image={'./universo3.png'}
                alt={'Image Spot'}
                href={'/'} // Adicionando o link
            />
            <Gridspot
                classe={style.four}
                text={'Perguntas Frequentes'}
                image={'./universo5.jpg'}
                alt={'Image Spot'}
                href={'/contato#faq'} // Adicionando o link
            />
            <Gridspot
                classe={style.five}
                text={'Produtos'}
                image={'./universo4.jpg'}
                alt={'Image Spot'}
                href={'/produtos'} // Adicionando o link
            />
            <Gridspot
                classe={style.five}
                text={'Mar de Histórias'}
                image={'./BANNER-03.jpg'}
                alt={'Image Spot'}
                href={'/'} // Adicionando o link
            />
            <Gridspot
                classe={style.five}
                text={'Galeria'}
                image={'./universo6.png'}
                alt={'Image Spot'}
                href={'/'} // Adicionando o link
            />
            <Gridspot
                classe={style.five}
                text={'Imprensa'}
                image={'./universo6.png'}
                alt={'Image Spot'}
                href={'/imprensa'} // Adicionando o link
            />
            <Gridspot
                classe={style.five}
                text={'Quem Somos'}
                image={'./universo6.png'}
                alt={'Image Spot'}
                href={'/quem-somos'} // Adicionando o link
            />
            <Gridspot
                classe={style.five}
                text={'Um Mar de Histórias'}
                image={'./universo6.png'}
                alt={'Image Spot'}
                href={'/'} // Adicionando o link
            />
            <Gridspot
                classe={style.five}
                text={'Observatório dos corais'}
                image={'./universo6.png'}
                alt={'Image Spot'}
                href={'/'} // Adicionando o link
            />
            <Gridspot
                classe={style.five}
                text={'Observatório dos corais'}
                image={'./universo6.png'}
                alt={'Image Spot'}
                href={'/'} // Adicionando o link
            />
        </section>
    )
}

export function Gridspot({ image, alt, classe, text, href }) {
    const boundingRef = useRef(null)

    return (
        <a href={href}
            onMouseLeave={() => (boundingRef.current = null)}
            onMouseEnter={(ev) => {
                boundingRef.current = ev.currentTarget.getBoundingClientRect();
            }}
            onMouseMove={(ev) => {
                if (!boundingRef.current) return;
                const x = ev.clientX - boundingRef.current.left;
                const y = ev.clientY - boundingRef.current.top;
                const xPercentage = x / boundingRef.current.width;
                const yPercentage = y / boundingRef.current.height;
                const xRotation = (xPercentage - 0.5) * 20;
                const yRotation = (0.5 - yPercentage) * 20;

                ev.currentTarget.style.setProperty("--x-rotation", `${yRotation}deg`);
                ev.currentTarget.style.setProperty("--y-rotation", `${xRotation}deg`);
            }}
            className={`${style.gridSpot} ${classe}`}
        >
            <h2>{text}</h2>
            <img src={image} alt={alt} />
            <a className={style.callToAction} href={href}>
                {/* <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black" />
                </svg> */}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"><path d="M579.8 267.7c56.5-56.5 56.5-148 0-204.5c-50-50-128.8-56.5-186.3-15.4l-1.6 1.1c-14.4 10.3-17.7 30.3-7.4 44.6s30.3 17.7 44.6 7.4l1.6-1.1c32.1-22.9 76-19.3 103.8 8.6c31.5 31.5 31.5 82.5 0 114L422.3 334.8c-31.5 31.5-82.5 31.5-114 0c-27.9-27.9-31.5-71.8-8.6-103.8l1.1-1.6c10.3-14.4 6.9-34.4-7.4-44.6s-34.4-6.9-44.6 7.4l-1.1 1.6C206.5 251.2 213 330 263 380c56.5 56.5 148 56.5 204.5 0L579.8 267.7zM60.2 244.3c-56.5 56.5-56.5 148 0 204.5c50 50 128.8 56.5 186.3 15.4l1.6-1.1c14.4-10.3 17.7-30.3 7.4-44.6s-30.3-17.7-44.6-7.4l-1.6 1.1c-32.1 22.9-76 19.3-103.8-8.6C74 372 74 321 105.5 289.5L217.7 177.2c31.5-31.5 82.5-31.5 114 0c27.9 27.9 31.5 71.8 8.6 103.9l-1.1 1.6c-10.3 14.4-6.9 34.4 7.4 44.6s34.4 6.9 44.6-7.4l1.1-1.6C433.5 260.8 427 182 377 132c-56.5-56.5-148-56.5-204.5 0L60.2 244.3z"/></svg>
            </a>
        </a>
    )
}
