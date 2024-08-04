import React, { useState, useEffect } from 'react';
import Modal from 'react-modal';
import axios from 'axios';
import Swal from 'sweetalert2';
import { Link } from '@inertiajs/react';
import { useSpring, animated } from '@react-spring/web';

const CartModal = () => {
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [cartItems, setCartItems] = useState([]);

    const openModal = async () => {
        try {
            const response = await axios.get('/api/cart');
            setCartItems(response.data);
            setModalIsOpen(true);
        } catch (error) {
            console.error('Erro ao buscar itens do carrinho:', error);
            Swal.fire('Erro', 'Não foi possível carregar o carrinho', 'error');
        }
    };

    const closeModal = () => {
        setModalIsOpen(false);
    };

    const modalAnimation = useSpring({
        transform: modalIsOpen ? 'translateX(0%)' : 'translateX(100%)',
        opacity: modalIsOpen ? 1 : 0,
    });

    return (
        <>
            <div className="flex items-center space-x-[8px]">
                <div className="flex space-x-2">
                    <a onClick={openModal} className={`font-criteria`}>
                        Ver Carrinho
                        <div>
                            <svg width="122" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clipPath="url(#clip0_206_140)">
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
                </div>
            </div>

                <animated.div   isOpen={modalIsOpen}
                onRequestClose={closeModal} style={modalAnimation} className="fixed right-0 top-0 w-1/4 h-full bg-white shadow-lg p-4 overflow-y-auto">
                    <h2 className="text-2xl font-bold mb-4">Carrinho</h2>
                    {cartItems.length === 0 ? (
                        <p>Seu carrinho está vazio.</p>
                    ) : (
                        <ul>
                            {cartItems.map((item) => (
                                <li key={item.id} className="border-b py-2">
                                    Produto ID: {item.product_id} - Quantidade: {item.quantity}
                                </li>
                            ))}
                        </ul>
                    )}
                    <button
                        onClick={closeModal}
                        className="mt-4 bg-red-500 text-white py-2 px-4 rounded hover:bg-red-700"
                    >
                        Fechar Carrinho
                    </button>
                    <Link href="/pagamento">
                        <button
                            className="mt-4 bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700"
                        >
                            Ir para Pagamento
                        </button>
                    </Link>
                </animated.div>

        </>
    );
};

export default CartModal;
