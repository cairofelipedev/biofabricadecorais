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
        </a>
    )
}