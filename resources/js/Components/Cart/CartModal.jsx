import React, { useState } from 'react';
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

    const removeItemFromCart = async (productId) => {
        try {
            console.log('Removendo item:', productId);
            await axios.post('/api/cart/remove', { product_id: productId });
            setCartItems(cartItems.filter(item => item.product_id !== productId));
            Swal.fire('Sucesso', 'Item removido do carrinho', 'success');
        } catch (error) {
            console.error('Erro ao remover item do carrinho:', error);
            Swal.fire('Erro', 'Não foi possível remover o item do carrinho', 'error');
        }
    };

    const modalAnimation = useSpring({
        transform: modalIsOpen ? 'translateX(0%)' : 'translateX(100%)',
        opacity: modalIsOpen ? 1 : 0,
    });

    return (
        <>
            <div className="flex justify-center items-center gap-10">
                <button onClick={openModal} className="bg-white h-12 w-12 flex justify-center items-center rounded-full">
                    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_164_273)">
                            <path d="M8.75 12.5L15 5L21.25 12.5" stroke="#35BBED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M26.25 12.5L23.75 22.5C23.6331 23.2165 23.3189 23.8591 22.8621 24.3159C22.4053 24.7726 21.8349 25.0147 21.25 25H8.75C8.16513 25.0147 7.59465 24.7726 7.13786 24.3159C6.68106 23.8591 6.36688 23.2165 6.25 22.5L3.75 12.5H26.25Z" stroke="#35BBED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M15 21.25C16.3807 21.25 17.5 20.1307 17.5 18.75C17.5 17.3693 16.3807 16.25 15 16.25C13.6193 16.25 12.5 17.3693 12.5 18.75C12.5 20.1307 13.6193 21.25 15 21.25Z" stroke="#35BBED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </g>
                        <defs>
                            <clipPath id="clip0_164_273">
                                <rect width="30" height="30" fill="white" />
                            </clipPath>
                        </defs>
                    </svg>
                </button>

                <Link href="/adote-um-coral" className="lg:block hidden bg-[#35BBED] px-10 py-3 rounded-full">
                    <div className="flex justify-center items-center gap-3">
                        Adote um coral
                        <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black" />
                        </svg>
                    </div>
                </Link>
            </div>

            <animated.div isOpen={modalIsOpen}
                onRequestClose={closeModal} style={modalAnimation} className="z-10 fixed right-0 top-0 lg:w-1/4 w-full h-full bg-white shadow-lg p-4 overflow-y-auto">
                <h2 className="text-2xl font-bold mb-4">Carrinho</h2>
                {cartItems.length === 0 ? (
                    <p>Seu carrinho está vazio.</p>
                ) : (
                    <ul>
                        {cartItems.map((item) => (
                            <li key={item.id} className="border-b py-2 flex justify-between items-center">
                                <div>
                                    Produto ID: {item.product_id} - Quantidade: {item.quantity}
                                </div>
                                <button
                                    onClick={() => removeItemFromCart(item.product_id)}
                                    className="bg-red-500 text-white py-1 px-2 rounded hover:bg-red-700"
                                >
                                    Remover
                                </button>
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
