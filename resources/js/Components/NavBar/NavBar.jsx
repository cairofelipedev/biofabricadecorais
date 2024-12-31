import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { FiMenu, FiExternalLink } from 'react-icons/fi';
import { FaTimesCircle } from "react-icons/fa";
import Lenis from 'lenis'

import CartModal from '../Cart/CartModal';
import { motion } from 'framer-motion';
import style from './NavBar.module.scss'

export default function NavBar({ scrollEffect = false }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        if (scrollEffect) {
            const handleScroll = () => {
                setIsScrolled(window.scrollY > 0);
            };

            window.addEventListener('scroll', handleScroll);

            return () => {
                window.removeEventListener('scroll', handleScroll);
            };
        }
    }, [scrollEffect]);

    const lenis = new Lenis()

    useEffect(() => {
        lenis.on('scroll', (e) => {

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

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    let closeClass = ''
    const [isActive, setActive] = useState(false)

    if (setActive) {
        closeClass = style.close
    } else {
        closeClass = ''
    }

    const variants = {
        open: {
            width: '350px',
            height: '300px',
        },
        closed: {
            width: '36px',
            height: '36px',
        }
    }

    const variants2 = {
        open: {
            top: '10px',
            width: '40px',
            height: '40px',
        },
        closed: {
            top: '-10px',
            width: '56px',
            height: '56px',
        }
    }

    const variants3 = {
        open: {
            width: '400px',
            height: '300px',
            opacity: 1

        },
        closed: {
            width: '46px',
            height: '46px',
            opacity: 0
        }
    }

    let navComplet = style.navComplet
    let navNone = style.navNone

    return (
        <>
            <nav
                className={`fixed w-full transition-colors duration-300 z-[1000] py-2 ${scrollEffect
                        ? isScrolled
                            ? 'bg-bfcblue'
                            : 'bg-transparent'
                        : 'bg-bfcblue'
                    }`}
            >

                <div className=" max-w-7xl mx-auto flex justify-between items-center px-4 lg:px-0">
                    <Link href="/" className="lg:hidden">
                        <img src="/logoWhite.png" alt="Logo" className={`lg:absolute rounded-full`} />
                    </Link>

                    {/* Logo */}
                    <Link href="/" className={`hidden lg:block rounded-full`}>
                        <img src="/logoWhite.png" alt="Logo" />
                    </Link>

                    {/* Desktop Menu */}
                    <div className={`gap-[30px] lg:flex text-black hidden`}>
                        <Link href="/" className={`${style.linkNav} ${style.onLink}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M575.8 255.5c0 18-15 32.1-32 32.1l-32 0 .7 160.2c0 2.7-.2 5.4-.5 8.1l0 16.2c0 22.1-17.9 40-40 40l-16 0c-1.1 0-2.2 0-3.3-.1c-1.4 .1-2.8 .1-4.2 .1L416 512l-24 0c-22.1 0-40-17.9-40-40l0-24 0-64c0-17.7-14.3-32-32-32l-64 0c-17.7 0-32 14.3-32 32l0 64 0 24c0 22.1-17.9 40-40 40l-24 0-31.9 0c-1.5 0-3-.1-4.5-.2c-1.2 .1-2.4 .2-3.6 .2l-16 0c-22.1 0-40-17.9-40-40l0-112c0-.9 0-1.9 .1-2.8l0-69.7-32 0c-18 0-32-14-32-32.1c0-9 3-17 10-24L266.4 8c7-7 15-8 22-8s15 2 21 7L564.8 231.5c8 7 12 15 11 24z" /></svg>
                            Home
                        </Link>
                        <Link href="/quem-somos" className={`${style.linkNav}`}>
                            Quem Somos
                        </Link>
                        <div href="/quem-somos" className={`${style.linkNav} ${style.linkNavDropDown}`}>
                            <p className={style.link}>Produtos</p>

                            <div className={`${style.capulseDrop}`}>
                                <div className={style.dropDown}>
                                    <a href='/projetos' className={style.columnDrop}>
                                        <div className={style.iconArea}>
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M0 80C0 53.5 21.5 32 48 32l96 0c26.5 0 48 21.5 48 48l0 16 192 0 0-16c0-26.5 21.5-48 48-48l96 0c26.5 0 48 21.5 48 48l0 96c0 26.5-21.5 48-48 48l-96 0c-26.5 0-48-21.5-48-48l0-16-192 0 0 16c0 1.7-.1 3.4-.3 5L272 288l96 0c26.5 0 48 21.5 48 48l0 96c0 26.5-21.5 48-48 48l-96 0c-26.5 0-48-21.5-48-48l0-96c0-1.7 .1-3.4 .3-5L144 224l-96 0c-26.5 0-48-21.5-48-48L0 80z" /></svg>
                                        </div>
                                        <div className={style.textArea}>
                                            <h2>Projetos</h2>
                                            <p>Apoie nossa causa</p>
                                        </div>
                                    </a>

                                    <a href='/turismoregenerativo' className={style.columnDrop}>
                                        <div className={style.iconArea}>
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M309.5 178.4L447.9 297.1c-1.6 .9-3.2 2-4.8 3c-18 12.4-40.1 20.3-59.2 20.3c-19.6 0-40.8-7.7-59.2-20.3c-22.1-15.5-51.6-15.5-73.7 0c-17.1 11.8-38 20.3-59.2 20.3c-10.1 0-21.1-2.2-31.9-6.2C163.1 193.2 262.2 96 384 96l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-26.9 0-52.3 6.6-74.5 18.4zM160 160A64 64 0 1 1 32 160a64 64 0 1 1 128 0zM306.5 325.9C329 341.4 356.5 352 384 352c26.9 0 55.4-10.8 77.4-26.1c0 0 0 0 0 0c11.9-8.5 28.1-7.8 39.2 1.7c14.4 11.9 32.5 21 50.6 25.2c17.2 4 27.9 21.2 23.9 38.4s-21.2 27.9-38.4 23.9c-24.5-5.7-44.9-16.5-58.2-25C449.5 405.7 417 416 384 416c-31.9 0-60.6-9.9-80.4-18.9c-5.8-2.7-11.1-5.3-15.6-7.7c-4.5 2.4-9.7 5.1-15.6 7.7c-19.8 9-48.5 18.9-80.4 18.9c-33 0-65.5-10.3-94.5-25.8c-13.4 8.4-33.7 19.3-58.2 25c-17.2 4-34.4-6.7-38.4-23.9s6.7-34.4 23.9-38.4c18.1-4.2 36.2-13.3 50.6-25.2c11.1-9.4 27.3-10.1 39.2-1.7c0 0 0 0 0 0C136.7 341.2 165.1 352 192 352c27.5 0 55-10.6 77.5-26.1c11.1-7.9 25.9-7.9 37 0z" /></svg>
                                        </div>
                                        <div className={style.textArea}>
                                            <h2>Turismos regenerativo</h2>
                                            <p>Viva essa experiência</p>
                                        </div>
                                    </a>

                                    <a href='/adote' className={style.columnDrop}>
                                        <div className={style.iconArea}>
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M269.4 2.9C265.2 1 260.7 0 256 0s-9.2 1-13.4 2.9L54.3 82.8c-22 9.3-38.4 31-38.3 57.2c.5 99.2 41.3 280.7 213.6 363.2c16.7 8 36.1 8 52.8 0C454.7 420.7 495.5 239.2 496 140c.1-26.2-16.3-47.9-38.3-57.2L269.4 2.9zM144 221.3c0-33.8 27.4-61.3 61.3-61.3c16.2 0 31.8 6.5 43.3 17.9l7.4 7.4 7.4-7.4c11.5-11.5 27.1-17.9 43.3-17.9c33.8 0 61.3 27.4 61.3 61.3c0 16.2-6.5 31.8-17.9 43.3l-82.7 82.7c-6.2 6.2-16.4 6.2-22.6 0l-82.7-82.7c-11.5-11.5-17.9-27.1-17.9-43.3z" /></svg>
                                        </div>
                                        <div className={style.textArea}>
                                            <h2>Adoção de corais</h2>
                                            <p>Ajude o planeta</p>
                                        </div>
                                    </a>

                                    <a href='educa-bio' className={style.columnDrop}>
                                        <div className={style.iconArea}>
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M249.6 471.5c10.8 3.8 22.4-4.1 22.4-15.5l0-377.4c0-4.2-1.6-8.4-5-11C247.4 52 202.4 32 144 32C93.5 32 46.3 45.3 18.1 56.1C6.8 60.5 0 71.7 0 83.8L0 454.1c0 11.9 12.8 20.2 24.1 16.5C55.6 460.1 105.5 448 144 448c33.9 0 79 14 105.6 23.5zm76.8 0C353 462 398.1 448 432 448c38.5 0 88.4 12.1 119.9 22.6c11.3 3.8 24.1-4.6 24.1-16.5l0-370.3c0-12.1-6.8-23.3-18.1-27.6C529.7 45.3 482.5 32 432 32c-58.4 0-103.4 20-123 35.6c-3.3 2.6-5 6.8-5 11L304 456c0 11.4 11.7 19.3 22.4 15.5z" /></svg>
                                        </div>
                                        <div className={style.textArea}>
                                            <h2>Educa BIO</h2>
                                            <p>Educação que muda o mundo</p>
                                        </div>
                                    </a>
                                    <a href='/bfc-e-voce' className={style.columnDrop}>
                                        <div className={style.iconArea}>
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M160 112c0-35.3 28.7-64 64-64s64 28.7 64 64l0 48-128 0 0-48zm-48 48l-64 0c-26.5 0-48 21.5-48 48L0 416c0 53 43 96 96 96l256 0c53 0 96-43 96-96l0-208c0-26.5-21.5-48-48-48l-64 0 0-48C336 50.1 285.9 0 224 0S112 50.1 112 112l0 48zm24 48a24 24 0 1 1 0 48 24 24 0 1 1 0-48zm152 24a24 24 0 1 1 48 0 24 24 0 1 1 -48 0z" /></svg>
                                        </div>
                                        <div className={style.textArea}>
                                            <h2>BFC e Você</h2>
                                            <p>Apoie a BFC</p>
                                        </div>
                                    </a>
                                    <a href='/loja' className={style.columnDrop}>
                                        <div className={`${style.iconArea} ${style.whatsapp}`}>
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" /></svg>
                                        </div>
                                        <div className={style.textArea}>
                                            <h2>Fale conosco</h2>
                                            <p>Fale com nossa equipe</p>
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </div>
                        {/* <Link href="/quem-somos#projetos" className="text-white">
                            Projetos
                        </Link> */}
                        {/* <Link href="/turismoregenerativo" className="text-white">
                            Turismo Regenerativo
                        </Link> */}
                        {/* <Link href="/adote" className="text-white">
                            Adoção
                        </Link> */}
                        <Link href="/loja" className={style.linkNav}>
                            Loja
                        </Link>
                        {/* <Link href="/educabio" className="text-white">
                            Educa Bio
                        </Link> */}
                    </div>

                    {/* Call To Action */}
                    <div className="flex gap-4">
                        <CartModal />
                        <button className="lg:hidden" onClick={toggleMenu}>
                            {isMenuOpen ? <FaTimesCircle className="text-white text-2xl" /> : <FiMenu className="text-white text-2xl" />}
                        </button>
                        <div className={`${style.callToAction} hidden lg:flex items-center gap-2 px-8 text-white rounded-full text-sm`}>
                            <a href='/contato' className="flex justify-center items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z" /></svg>
                                Fale conosco
                            </a>
                        </div>
                    </div>
                </div>
                <div className={`${style.menuMobile} lg:hidden lg:flex text-black space-x-10 ${isMenuOpen ? 'block' : 'hidden'}`}>
                    <div className="justify-center flex text-white">
                        <div className="">
                            <Link href="/">
                                <h1 className="text-2xl mb-2">Home</h1>
                                {/* <FiExternalLink className="lg:ml-2" /> */}
                            </Link>
                            <Link href="/adote">
                                <h1 className="text-2xl mb-2">Adoção</h1>
                                {/* <FiExternalLink className="lg:ml-2" /> */}
                            </Link>
                            <Link href="/turismoregenerativo">
                                <h1 className="text-2xl mb-2">Turismo</h1>
                                {/* <FiExternalLink className="lg:ml-2" /> */}
                            </Link>
                            <Link href="/quem-somos">
                                <h1 className="text-2xl mb-2">Turismo</h1>
                                {/* <FiExternalLink className="lg:ml-2" /> */}
                            </Link>
                            <Link href="/loja">
                                <h1 className="text-2xl mb-2">Loja</h1>
                                {/* <FiExternalLink className="lg:ml-2" /> */}
                            </Link>
                            <Link href="/quem-somos#projetos">
                                <h1 className="text-2xl mb-2"> Projetos</h1>
                                {/* <FiExternalLink className="lg:ml-2" /> */}
                            </Link>
                            <Link href="/adote">
                                <div className="flex justify-center items-center gap-3 bg-[#35BBED] py-3 rounded-full px-10 mb-4">
                                    Adote um coral
                                    <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black" />
                                    </svg>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Inferior Links */}
            <motion.div
                className={`${style.iferiorLinks} ${isActive ? closeClass : ""}`}
                variants={variants}
                animate={isActive ? "open" : "closed"}
                initial="closed"
            >
                <motion.button
                    className={style.buttonCloseOpen}
                    onClick={() => { setActive(!isActive) }}
                    variants={variants2}
                    animate={isActive ? "open" : "closed"}
                    initial="closed"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z" /></svg>
                </motion.button>

                <motion.ul className={style.linkList}
                    variants={variants}
                    animate={isActive ? "open" : "closed"}
                    initial="closed"
                >
                    <li>
                        <a href="/turismoregenerativo">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M309.5 178.4L447.9 297.1c-1.6 .9-3.2 2-4.8 3c-18 12.4-40.1 20.3-59.2 20.3c-19.6 0-40.8-7.7-59.2-20.3c-22.1-15.5-51.6-15.5-73.7 0c-17.1 11.8-38 20.3-59.2 20.3c-10.1 0-21.1-2.2-31.9-6.2C163.1 193.2 262.2 96 384 96l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-26.9 0-52.3 6.6-74.5 18.4zM160 160A64 64 0 1 1 32 160a64 64 0 1 1 128 0zM306.5 325.9C329 341.4 356.5 352 384 352c26.9 0 55.4-10.8 77.4-26.1c0 0 0 0 0 0c11.9-8.5 28.1-7.8 39.2 1.7c14.4 11.9 32.5 21 50.6 25.2c17.2 4 27.9 21.2 23.9 38.4s-21.2 27.9-38.4 23.9c-24.5-5.7-44.9-16.5-58.2-25C449.5 405.7 417 416 384 416c-31.9 0-60.6-9.9-80.4-18.9c-5.8-2.7-11.1-5.3-15.6-7.7c-4.5 2.4-9.7 5.1-15.6 7.7c-19.8 9-48.5 18.9-80.4 18.9c-33 0-65.5-10.3-94.5-25.8c-13.4 8.4-33.7 19.3-58.2 25c-17.2 4-34.4-6.7-38.4-23.9s6.7-34.4 23.9-38.4c18.1-4.2 36.2-13.3 50.6-25.2c11.1-9.4 27.3-10.1 39.2-1.7c0 0 0 0 0 0C136.7 341.2 165.1 352 192 352c27.5 0 55-10.6 77.5-26.1c11.1-7.9 25.9-7.9 37 0z" /></svg>
                            <div className={style.info}>
                                <p>Turismo Regenerativo</p>
                                <span>Viva essa experiência</span>
                            </div>
                        </a>
                    </li>
                    <li>
                        <a href="/adote">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M269.4 2.9C265.2 1 260.7 0 256 0s-9.2 1-13.4 2.9L54.3 82.8c-22 9.3-38.4 31-38.3 57.2c.5 99.2 41.3 280.7 213.6 363.2c16.7 8 36.1 8 52.8 0C454.7 420.7 495.5 239.2 496 140c.1-26.2-16.3-47.9-38.3-57.2L269.4 2.9zM144 221.3c0-33.8 27.4-61.3 61.3-61.3c16.2 0 31.8 6.5 43.3 17.9l7.4 7.4 7.4-7.4c11.5-11.5 27.1-17.9 43.3-17.9c33.8 0 61.3 27.4 61.3 61.3c0 16.2-6.5 31.8-17.9 43.3l-82.7 82.7c-6.2 6.2-16.4 6.2-22.6 0l-82.7-82.7c-11.5-11.5-17.9-27.1-17.9-43.3z" /></svg>
                            <div className={style.info}>
                                <p>Adoção de corais</p>
                                <span>Viva essa experiência</span>
                            </div>
                        </a>
                    </li>
                    <li>
                        <a href="/bfc-e-voce">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M160 112c0-35.3 28.7-64 64-64s64 28.7 64 64l0 48-128 0 0-48zm-48 48l-64 0c-26.5 0-48 21.5-48 48L0 416c0 53 43 96 96 96l256 0c53 0 96-43 96-96l0-208c0-26.5-21.5-48-48-48l-64 0 0-48C336 50.1 285.9 0 224 0S112 50.1 112 112l0 48zm24 48a24 24 0 1 1 0 48 24 24 0 1 1 0-48zm152 24a24 24 0 1 1 48 0 24 24 0 1 1 -48 0z" /></svg>
                            <div className={style.info}>
                                <p>BFC e Você</p>
                                <span>Viva essa experiência</span>
                            </div>
                        </a>
                    </li>
                </motion.ul>
            </motion.div>
        </>
    );
}
