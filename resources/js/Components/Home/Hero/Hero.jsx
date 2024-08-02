import style from './Hero.module.scss'
import { Link } from '@inertiajs/react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Lenis from 'lenis'
import { useRef, useEffect } from 'react'

export default function Hero() {
    const lenis = new Lenis()

    useEffect(() => {
        lenis.on('scroll', (e) => {
            console.log(e)
        })

        function raf(time) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }

        requestAnimationFrame(raf)

        return () => {
            lenis.destroy()
        }
    }, [lenis])

    const container = useRef()
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start start', 'end end'],
    })

    const width = useTransform(scrollYProgress, [0, 0.5], ["100vw", "85vw"])
    const height = useTransform(scrollYProgress, [0, 0.5], ["100vh", "85vh"])
    const borderRadius = useTransform(scrollYProgress, [0, 0.5], ["0px", "40px"])

    return (
        <section className={style.offContainer} ref={container}>
            <div className={style.container}>
                {/* Internal Container */}
                <motion.article 
                    className={style.internalContainer}
                    scrollYProgress={scrollYProgress}
                    style={{ width, height, borderRadius }}
                >
                    {/* Background Video */}
                    <motion.video className={style.videoBackground} 
                        src="./video/video3.mp4"
                        autoPlay
                        loop
                        muted
                        scrollYProgress={scrollYProgress}
                        style={{ borderRadius }}
                    />  

                    {/* Navbar */}
                    <nav className={style.navBar}>
                        {/* Logo */}
                        <img className={style.logo} src="./logoWhite.png" alt="logo" />

                        {/* Links */}
                        <div className={style.areaLinks}>
                            <Link href='#'>Parceiras</Link>
                            <Link href='#'>Experiências</Link>
                            <Link href='#'>Adoção</Link>
                            <Link href='#'>Impacto</Link>
                        </div>

                        {/* Buttons Area */}
                        <div className={style.buttonsArea}>
                            <button className={style.shopButton}>
                                <img src="./icons/brazilIcon.png" alt="" />
                            </button>

                            <Link className={style.callToAction}>
                                Adote um coral
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff"/>
                                </svg>
                            </Link>
                        </div>
                    </nav>

                    {/* Hero Text */}
                    <div className={style.heroTextArea}>
                        <h1>Você pode ajudar a salvar os oceanos</h1>
                        <p>Conheça o projeto</p>
                        <motion.a href='#' className={style.callToAction}>
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff"/>
                            </svg>
                        </motion.a>
                    </div>

                    {/* Bottom Area */}
                    <div className={style.containerBottomArea}>
                        <div className={style.bottomArea}>
                            {/* Icon Area */}
                            <div className={style.iconArea}>
                                <img src="./coralIcon.png" alt="" />
                                <p>Você pode ajudar a Salvar os oceano junto conosco nesse jornada agora mesmo!</p>
                            </div>

                            {/* Social Icons */}
                            <div className={style.socialIcons}>
                                {/* Instagram */}
                                <a href="">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12.0027 5.8467C8.59743 5.8467 5.85075 8.594 5.85075 12C5.85075 15.406 8.59743 18.1533 12.0027 18.1533C15.4079 18.1533 18.1546 15.406 18.1546 12C18.1546 8.594 15.4079 5.8467 12.0027 5.8467ZM12.0027 16.0004C9.80212 16.0004 8.00312 14.2064 8.00312 12C8.00312 9.7936 9.79677 7.99955 12.0027 7.99955C14.2086 7.99955 16.0022 9.7936 16.0022 12C16.0022 14.2064 14.2032 16.0004 12.0027 16.0004ZM19.8412 5.595C19.8412 6.39295 19.1987 7.03024 18.4062 7.03024C17.6085 7.03024 16.9713 6.38759 16.9713 5.595C16.9713 4.80241 17.6138 4.15977 18.4062 4.15977C19.1987 4.15977 19.8412 4.80241 19.8412 5.595ZM23.9157 7.05166C23.8247 5.12909 23.3856 3.42608 21.9775 2.02298C20.5747 0.619882 18.8721 0.180743 16.9499 0.0843468C14.9689 -0.0281156 9.03112 -0.0281156 7.05008 0.0843468C5.1333 0.175388 3.43068 0.614526 2.02253 2.01763C0.614389 3.42073 0.180703 5.12373 0.0843279 7.0463C-0.0281093 9.02778 -0.0281093 14.9669 0.0843279 16.9483C0.175349 18.8709 0.614389 20.5739 2.02253 21.977C3.43068 23.3801 5.12794 23.8193 7.05008 23.9157C9.03112 24.0281 14.9689 24.0281 16.9499 23.9157C18.8721 23.8246 20.5747 23.3855 21.9775 21.977C23.3803 20.5739 23.8193 18.8709 23.9157 16.9483C24.0281 14.9669 24.0281 9.03314 23.9157 7.05166ZM21.3564 19.0744C20.9388 20.1241 20.1303 20.9327 19.0755 21.3558C17.496 21.9824 13.7481 21.8378 12.0027 21.8378C10.2572 21.8378 6.50396 21.977 4.92984 21.3558C3.88042 20.9381 3.07195 20.1294 2.64897 19.0744C2.02253 17.4946 2.16709 13.7458 2.16709 12C2.16709 10.2542 2.02789 6.50006 2.64897 4.92558C3.06659 3.87593 3.87507 3.06728 4.92984 2.6442C6.50931 2.01763 10.2572 2.16222 12.0027 2.16222C13.7481 2.16222 17.5014 2.02298 19.0755 2.6442C20.1249 3.06192 20.9334 3.87058 21.3564 4.92558C21.9828 6.50541 21.8383 10.2542 21.8383 12C21.8383 13.7458 21.9828 17.4999 21.3564 19.0744Z" fill="#0049C4"/>
                                    </svg>
                                </a>
                                {/* Linkedin */}
                                <a href="">
                                    <svg width="21" height="24" viewBox="0 0 21 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4.70156 21H0.346875V6.97969H4.70156V21ZM2.52187 5.06719C1.12969 5.06719 0 3.91406 0 2.52187C0 1.85303 0.265697 1.21158 0.73864 0.73864C1.21158 0.265697 1.85303 0 2.52187 0C3.19072 0 3.83217 0.265697 4.30511 0.73864C4.77805 1.21158 5.04375 1.85303 5.04375 2.52187C5.04375 3.91406 3.91406 5.06719 2.52187 5.06719ZM20.9953 21H16.65V14.175C16.65 12.5484 16.6172 10.4625 14.3859 10.4625C12.1219 10.4625 11.775 12.2297 11.775 14.0578V21H7.425V6.97969H11.6016V8.89219H11.6625C12.2438 7.79062 13.6641 6.62812 15.7828 6.62812C20.1891 6.62812 21 9.52969 21 13.2984V21H20.9953Z" fill="#0049C4"/>
                                    </svg>
                                </a>
                                {/* Tik Tok */}
                                <a href="">
                                    <svg width="21" height="24" viewBox="0 0 21 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g clip-path="url(#clip0_165_310)">
                                        <path d="M21 9.83906C18.9356 9.84348 16.922 9.19907 15.2438 7.99688V16.3781C15.2433 17.9304 14.7689 19.4455 13.884 20.7208C12.9991 21.9961 11.7459 22.9708 10.292 23.5146C8.83813 24.0584 7.25287 24.1453 5.74825 23.7638C4.24364 23.3822 2.89139 22.5503 1.87237 21.3794C0.853351 20.2084 0.216138 18.7543 0.0459537 17.2114C-0.12423 15.6685 0.180728 14.1104 0.920044 12.7456C1.65936 11.3807 2.79778 10.2741 4.18306 9.57374C5.56834 8.8734 7.13443 8.61272 8.67188 8.82656V13.0406C7.96888 12.8193 7.21393 12.8258 6.51483 13.0591C5.81573 13.2925 5.20822 13.7407 4.77905 14.3399C4.34988 14.939 4.12099 15.6585 4.12506 16.3955C4.12913 17.1325 4.36596 17.8493 4.80173 18.4437C5.2375 19.0381 5.84993 19.4796 6.55157 19.7052C7.25321 19.9308 8.00818 19.9289 8.70869 19.6998C9.4092 19.4708 10.0194 19.0262 10.4523 18.4297C10.8851 17.8332 11.1183 17.1151 11.1188 16.3781V0H15.2438C15.2414 0.348874 15.2712 0.69722 15.3328 1.04063C15.4763 1.80609 15.7743 2.53427 16.2087 3.18065C16.6431 3.82703 17.2048 4.37804 17.8594 4.8C18.7911 5.41539 19.8834 5.74306 21 5.74219V9.83906Z" fill="#0049C4"/>
                                        </g>
                                        <defs>
                                        <clipPath id="clip0_165_310">
                                        <rect width="21" height="24" fill="white"/>
                                        </clipPath>
                                        </defs>
                                    </svg>
                                </a>
                                {/* Tik Tok */}
                                <a href="">
                                    <svg width="21" height="24" viewBox="0 0 21 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g clip-path="url(#clip0_165_310)">
                                        <path d="M21 9.83906C18.9356 9.84348 16.922 9.19907 15.2438 7.99688V16.3781C15.2433 17.9304 14.7689 19.4455 13.884 20.7208C12.9991 21.9961 11.7459 22.9708 10.292 23.5146C8.83813 24.0584 7.25287 24.1453 5.74825 23.7638C4.24364 23.3822 2.89139 22.5503 1.87237 21.3794C0.853351 20.2084 0.216138 18.7543 0.0459537 17.2114C-0.12423 15.6685 0.180728 14.1104 0.920044 12.7456C1.65936 11.3807 2.79778 10.2741 4.18306 9.57374C5.56834 8.8734 7.13443 8.61272 8.67188 8.82656V13.0406C7.96888 12.8193 7.21393 12.8258 6.51483 13.0591C5.81573 13.2925 5.20822 13.7407 4.77905 14.3399C4.34988 14.939 4.12099 15.6585 4.12506 16.3955C4.12913 17.1325 4.36596 17.8493 4.80173 18.4437C5.2375 19.0381 5.84993 19.4796 6.55157 19.7052C7.25321 19.9308 8.00818 19.9289 8.70869 19.6998C9.4092 19.4708 10.0194 19.0262 10.4523 18.4297C10.8851 17.8332 11.1183 17.1151 11.1188 16.3781V0H15.2438C15.2414 0.348874 15.2712 0.69722 15.3328 1.04063C15.4763 1.80609 15.7743 2.53427 16.2087 3.18065C16.6431 3.82703 17.2048 4.37804 17.8594 4.8C18.7911 5.41539 19.8834 5.74306 21 5.74219V9.83906Z" fill="#0049C4"/>
                                        </g>
                                        <defs>
                                        <clipPath id="clip0_165_310">
                                        <rect width="21" height="24" fill="white"/>
                                        </clipPath>
                                        </defs>
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Dot */}
                    <div className={style.dotDecorator}></div>
                    
                    {/* Scroll Animation */}
                    <span className={style.scrollAnimationArea}>
                        <div className={style.mouseBody}>
                            <div className={style.dot}></div>
                        </div>
                    </span>
                </motion.article>
            </div>
        </section>
    )
}
