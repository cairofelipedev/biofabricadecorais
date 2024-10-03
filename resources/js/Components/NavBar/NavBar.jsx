import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { FiMenu, FiExternalLink } from 'react-icons/fi';
import { FaTimesCircle } from "react-icons/fa";

import CartModal from '../Cart/CartModal';
import { FaArrowRightLong } from "react-icons/fa6";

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
            <nav className={`absolute w-full transition-colors duration-300 ${isMenuOpen ? 'bg-bfcblue' : scrollEffect ? (isScrolled ? 'bg-bfcblue' : 'bg-transparent') : 'bg-bfcblue'} z-20 py-5`}>
                <div className="py-3 max-w-7xl mx-auto flex justify-between items-center px-4 lg:px-0">
                    <Link href="/" className="lg:hidden">
                        <img src="/logoWhite.png" alt="Logo" className={`lg:absolute rounded-full`} />
                    </Link>

                    {/* Logo */}
                    <Link href="/" className={`hidden lg:block rounded-full`}>
                        <img src="/logoWhite.png" alt="Logo" />
                    </Link>

                    {/* Desktop Menu */}
                    <div className={`lg:flex text-black space-x-10 font-versus-medium hidden`}>
                        <Link href="/" className="text-white">
                            Home
                        </Link>
                        <Link href="/adote" className="text-white">
                            Adoção
                        </Link>
                        <Link href="/turismoregenerativo" className="text-white">
                            Turismo Regenerativo
                        </Link>
                        <Link href="/quem-somos" className="text-white">
                            Quem Somos
                        </Link>
                        <Link href="/quem-somos#projetos" className="text-white">
                            Projetos
                        </Link>
                        <Link href="/loja" className="text-white">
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
                        <div className="hidden lg:flex items-center bg-bfcblue gap-2 px-8 text-white rounded-full text-sm">
                            <a href='/adote' className="flex justify-center items-center">
                                Adote um coral
                            </a>
                            <FaArrowRightLong className="text-white text-md" />
                        </div>
                    </div>
                </div>
                <div className={`lg:hidden lg:flex text-black space-x-10 font-versus-medium ${isMenuOpen ? 'block' : 'hidden'} bg-bfcblue`}>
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
        </>
    );
}
