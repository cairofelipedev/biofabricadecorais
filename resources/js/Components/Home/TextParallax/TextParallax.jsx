import style from './TextParallax.module.scss'

export default function TextParallax() {
    return (
        <section className={style.container}>
            <SlideText 
            />
        </section>
    )
}

export function SlideText({text1, text2, video1, video2}) {
    return (
        <div className={style.slideText}>

        </div>
    )
}