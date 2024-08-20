import { useRef } from 'react'
import style from './UniversoBFC.module.scss'

export default function UniversoBFC() {

    return (
        <section className={style.container}>
            <Gridspot 
                classe={style.first}
                text={'Observatorio'}
            />
            <Gridspot 
                classe={style.second}
                text={'Mar de historia'}
            />
            <Gridspot 
                classe={style.third}
                text={'Galeria'}
            />
            <Gridspot 
                classe={style.four}
                text={'Territorios'}
            />
            <Gridspot 
                classe={style.five}
                text={'Blog'}
            />
            <Gridspot 
                classe={style.six}
                text={'Historia'}
            />
        </section>
    )
}

export function Gridspot({image, classe, text}) {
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
            <p>{text}</p>
        </a>
    )
}