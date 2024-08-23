import style from './TextParallax.module.scss'

export default function TextParallax() {
    return (
        <section className={style.container}>
            <SlideText 
                text1={'Um  Ecossistema'}
                text2={'*  Equilibrado'}
                gif1={'./gifs/giphy.gif'}
                gif2={'./gifs/giphy3.gif'}
            />
            <SlideTextMiddle
                text1={''}
                text2={'* Por um bem maior e um oceano'}
                gif1={'./gifs/giphy5.gif'}
                gif2={'./gifs/giphy5.gif'}
            />
            <SlideText 
                text1={'Um  Ecossistema'}
                text2={'*  Equilibrado'}
                gif1={'./gifs/giphy4.gif'}
                gif2={'./gifs/giphy2.gif'}
            />

        </section>
    )
}

export function SlideText({text1, text2, gif1, gif2}) {
    return (
        <div className={style.slideText}>
            <p className={style.text1}>{text1}</p>
            <img className={style.gif1} src={gif1} alt="Gif 1" />
            <p className={style.text2}>{text2}</p>
            <img className={style.gif2} src={gif2} alt="Gif 2" />
            <p className={style.text1}>{text1}</p>
        </div>
    )
}

export function SlideTextMiddle({text1, text2, gif1, gif2}) {
    return (
        <div className={`${style.slideText} ${style.middleText}`}>
            <p className={style.text1}>{text1}</p>
            <p className={style.text2}>{text2}</p>
            <img className={style.gif1} src={gif1} alt="Gif 1" />
            <p className={style.text2}>{text2}</p>
            <img className={style.gif2} src={gif2} alt="Gif 2" />
        </div>
    )
}