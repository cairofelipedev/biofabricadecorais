import style from './Footer.module.scss'
import { Link } from '@inertiajs/react'

export default function Footer() {
    return (
        <section className={style.container}>
            {/* Internal Conteiner */}
            <article className={style.internalContainer}>

                {/* Background Video */}
                <video className={style.videoBackground} 
                    src="./video/background.mp4"
                    autoPlay='true'
                    loop='true'>    
                </video>

                {/* Scroll Animation */}
                <span className={style.scrollAnimationArea}>
                    <div className={style.mouseBody}>
                        <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                        </svg>
                    </div>
                </span>

                {/* Hero Text */}
                <div className={style.heroTextArea}>
                    {/* logo */}
                    <img className={style.logo} src="./logoWhite.png" alt="logo" />

                    <h1>Biofábrica de corais</h1>
                    <p>Você pode ajudar a Salvar os oceano junto conosco nesse jornada agora mesmo!</p>
                    
                    <form action="">
                        <input type="text" placeholder='Digite seu e-mail' />
                        <button>inscreva-se</button>
                    </form>
                </div>

                {/* Navbar */}
                <div className={style.navBar}>
                    <h2>Explore</h2>
                    <nav>
                        <Link href='#'>Impacto</Link>
                        <Link href='#'>Adote um coral</Link>
                        <Link href='#'>Experiências</Link>
                        <Link href='#'>Parceiras</Link>
                        <Link href='#'>Loja</Link>
                    </nav>
                    <Link href='#' className={style.callToActionPrincipal}>
                        Adote um coral
                        <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                        </svg>
                    </Link>
                </div>

                {/* Dot */}
                <div className={style.dotDecorator}>
                    <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black"/>
                    </svg>
                </div>
            </article>
        </section>
    )
}