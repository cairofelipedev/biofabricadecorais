import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { FiMenu, FiExternalLink } from 'react-icons/fi';
import { FaTimesCircle } from "react-icons/fa";

import style from './NavBar.module.css';
import CartModal from '../Cart/CartModal';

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
            <nav className={`absolute w-full transition-colors duration-300 ${isMenuOpen ? 'bg-bfcblue' : scrollEffect ? (isScrolled ? 'bg-bfcblue' : 'bg-transparent') : 'bg-bfcblue'} z-20`}>
                <div className="max-w-7xl mx-auto flex justify-between items-center px-4 lg:px-0">
                    <img src="/logoWhite.png" alt="Logo" className={`lg:hidden lg:absolute lg:left-[50%] p-5 rounded-full`} />
                    {/* Mobile Menu Button */}

                    {/* Logo */}
                    <a href="/" className={`hidden lg:block lg:left-[50%] p-5 rounded-full`}>
                        <img src="/logoWhite.png" alt="Logo" />
                    </a>

                    {/* Desktop Menu */}
                    <div className={`lg:flex text-black space-x-10 font-versus-medium hidden`}>
                        <Link href="/" className="text-white">
                            Home
                        </Link>
                        <Link href="/adote-um-coral" className="text-white">
                            Adoção
                        </Link>
                        <Link href="/turismo-regenerativo" className="text-white">
                            Turismo Regenerativo
                        </Link>
                        <Link href="/loja" className="text-white">
                            Loja
                        </Link>
                        <Link href="/" className="text-white">
                            Contato
                        </Link>
                    </div>

                    {/* Call To Action */}
                    <CartModal />
                </div>
                <div className={`lg:hidden lg:flex text-black space-x-10 font-versus-medium ${isMenuOpen ? 'block' : 'hidden'} bg-bfcblue`}>
                    <div className="justify-center flex py-5">
                        <div>
                            <Link href="/" className={`$"text-white"`}>
                                <h1 className="text-3xl"> Home</h1>
                                {/* <FiExternalLink className="lg:ml-2" /> */}
                            </Link>
                            <Link href="/seja-um-franqueado" className={`$"text-white"`}>
                                <h1 className="text-3xl"> Parceiras</h1>
                                {/* <FiExternalLink className="lg:ml-2" /> */}
                            </Link>
                            <Link href="/produto/creme-de-ninho" className={`$"text-white"`}>
                                <h1 className="text-3xl">Experiências</h1>
                                {/* <FiExternalLink className="lg:ml-2" /> */}
                            </Link>
                            <Link href="/" className={`$"text-white"`}>
                                <h1 className="text-3xl">Adoção</h1>
                                {/* <FiExternalLink className="lg:ml-2" /> */}
                            </Link>
                            <Link href="/" className={`$"text-white"`}>
                                <h1 className="text-3xl">Loja</h1>
                                {/* <FiExternalLink className="lg:ml-2" /> */}
                            </Link>
                            <Link href="/" className={`$"text-white"`}>
                                <h1 className="text-3xl">Impacto</h1>
                                {/* <FiExternalLink className="lg:ml-2" /> */}
                            </Link>
                            <Link href="adote-um-coral" className={`$"text-white"`}>
                                <h1 className="text-3xl">Adote um coral</h1>
                                {/* <FiExternalLink className="lg:ml-2" /> */}
                            </Link>
                        </div>
                    </div>

                </div>
            </nav>
        </>
    );
}
