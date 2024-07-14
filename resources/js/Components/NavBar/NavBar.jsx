import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
// import { FiMenu, FiExternalLink } from 'react-icons/fi';
// import { FaTimesCircle } from "react-icons/fa";

import style from './NavBar.module.css';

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

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <>
            <nav className={`${style.navBar} fixed w-full transition-colors duration-300 ${isMenuOpen ? 'bg-primary' : scrollEffect ? (isScrolled ? 'bg-primary' : 'bg-transparent') : 'bg-primary'} z-20`}>
                <div className="max-w-7xl mx-auto flex justify-between items-center lg:py-5 px-4 lg:px-0">
                    <img src="/images/logo.png" alt="Logo" className={`lg:hidden lg:absolute lg:left-[50%] ${scrollEffect ? (isScrolled ? 'bg-transparent' : 'bg-primary') : 'bg-primary'} p-5 rounded-full w-20`} />
                    {/* Mobile Menu Button */}


                    {/* Desktop Menu */}
                    <div className={`lg:flex text-white space-x-10 font-versus-medium hidden`}>
                        <Link href="/seja-um-franqueado" className={style.navLink}>
                            Quem Somos
                            <FiExternalLink className="ml-2" />
                        </Link>
                        <Link href="/produto/creme-de-ninho" className={style.navLink}>
                            Produtos
                            <FiExternalLink className="ml-2" />
                        </Link>
                        <Link href="/" className={style.navLink}>
                            Unidades
                            <FiExternalLink className="ml-2" />
                        </Link>
                        {/* <Link href="/" className={style.navLink}>
                            Área do Franqueado
                            <FiExternalLink className="ml-2" />
                        </Link> */}
                    </div>

                    {/* Logo */}
                    <a href="/" className={`hidden lg:block lg:absolute lg:left-[50%] ${scrollEffect ? (isScrolled ? 'bg-transparent' : 'bg-primary') : 'bg-primary'} p-5 rounded-full w-20`}>
                        <img src="/images/logo.png" alt="Logo"  />
                    </a>
                    {/* Call To Action */}
                    <div className="flex items-center space-x-[8px]">
                        <Link href="area-do-franqueado" className="bg-[#7f5ce6] text-white lg:flex flex font-criteria hidden lg:block text-[13px] h-max box-border py-[10px] px-[20px] rounded-full border border-[#7f5ce6] hover:bg-[#b6d049] hover:border-[#b6d049] hover:text-[#000] duration-[.3s]">
                            Área do Franqueado
                        </Link>
                        <div className="flex space-x-2">
                            <a href='/seja-um-franqueado' className={`${style.callToAction} font-criteria`}>
                                Seja um franqueado

                                <div className={style.areaIcon}>
                                    <svg width="122" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g clip-path="url(#clip0_206_140)">
                                            <path d="M15.8476 6.36441C15.8476 5.81198 15.399 5.36341 14.8466 5.36341L7.77552 5.36341C7.22309 5.36341 6.77452 5.81198 6.77452 6.36441C6.77452 6.91684 7.22309 7.36541 7.77552 7.36541L12.4358 7.3632L5.65641 14.1426C5.26529 14.5337 5.26529 15.1657 5.65641 15.5568C6.04753 15.9479 6.6795 15.9479 7.07062 15.5568L13.8478 8.77962L13.85 13.4355C13.85 13.9879 14.2986 14.4365 14.851 14.4365C15.4034 14.4365 15.852 13.9879 15.852 13.4355L15.852 6.36441H15.8476Z" fill="white" />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_206_140">
                                                <rect width="14" height="16" fill="white" transform="translate(0 9.90039) rotate(-45)" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </div>
                            </a>
                            <button className="lg:hidden" onClick={toggleMenu}>
                                {isMenuOpen ? <FaTimesCircle className="text-white text-2xl" /> : <FiMenu className="text-white text-2xl" />}
                            </button>
                        </div>
                    </div>
                </div>
                <div className={`lg:hidden lg:flex text-white space-x-10 font-versus-medium ${isMenuOpen ? 'block' : 'hidden'} bg-primary`}>
                    <div className="justify-center flex py-5">
                        <div>
                            <Link href="/" className={`${style.navLink}`}>
                                <h1 className="text-3xl"> Home</h1>
                                <FiExternalLink className="lg:ml-2" />
                            </Link>
                            <Link href="/seja-um-franqueado" className={`${style.navLink}`}>
                                <h1 className="text-3xl"> Quem somos</h1>
                                <FiExternalLink className="lg:ml-2" />
                            </Link>
                            <Link href="/produto/creme-de-ninho" className={`${style.navLink}`}>
                                <h1 className="text-3xl">Produtos</h1>
                                <FiExternalLink className="lg:ml-2" />
                            </Link>
                            <Link href="/" className={`${style.navLink}`}>
                                <h1 className="text-3xl">Unidades</h1>
                                <FiExternalLink className="lg:ml-2" />
                            </Link>
                            <Link href="area-do-franqueado" className={`${style.navLink}`}>
                                <h1 className="text-3xl">Área do Franqueado</h1>
                                <FiExternalLink className="lg:ml-2" />
                            </Link>
                        </div>
                    </div>

                </div>
            </nav>
        </>
    );
}
