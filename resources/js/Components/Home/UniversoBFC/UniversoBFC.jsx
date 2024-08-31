import { useRef } from 'react'
import style from './UniversoBFC.module.scss'

export default function UniversoBFC() {

    return (
        <section className={style.container}>
            <Gridspot 
                classe={style.first}
                text={'Observatorio'}
                image={'https://coralgardeners.org/cdn/shop/files/4_612c940f-7cb7-4ca5-8a02-7549314c7703.jpg?v=1717768456&width=1000'}
                alt={'Image Spot'}
            />
            <Gridspot 
                classe={style.second}
                text={'Mar de historia'}
                image={'https://coralgardeners.org/cdn/shop/files/5.jpg?v=1717768455&width=1000'}
                alt={'Image Spot'}
            />
            <Gridspot 
                classe={style.third}
                text={'Galeria'}
                image={'https://coralgardeners.org/cdn/shop/files/6.jpg?v=1717768456&width=1000'}
                alt={'Image Spot'}
            />
            <Gridspot 
                classe={style.four}
                text={'Territorios'}
                image={'https://coralgardeners.org/cdn/shop/files/7.jpg?v=1717768456&width=1000'}
                alt={'Image Spot'}
            />
            <Gridspot 
                classe={style.five}
                text={'Blog'}
                image={'https://coralgardeners.org/cdn/shop/files/Coral_Gardeners.png?v=1717768592&width=1440'}
                alt={'Image Spot'}
            />
            <Gridspot 
                classe={style.six}
                text={'Historia'}
                image={'https://coralgardeners.org/cdn/shop/files/10.jpg?v=1717768695&width=1000'}
                alt={'Image Spot'}
            />
        </section>
    )
}

export function Gridspot({image, alt, classe, text}) {
    const boundingRef = useRef(null)

    return(
        <a href='#' 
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

            <a className={style.callToAction} href="">
                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                </svg>
            </a>
        </a>
    )
}