import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { Link } from '@inertiajs/react';
import { useSpring, animated } from '@react-spring/web';
import { IoIosCloseCircle } from "react-icons/io";
import { RiDeleteBin6Line } from "react-icons/ri";

const CartModal = () => {
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [cartItems, setCartItems] = useState([]);
    const [hasItems, setHasItems] = useState(false);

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
            await axios.post('/api/cart/remove', { product_id: productId });
            const updatedCartItems = cartItems.filter(item => item.product_id !== productId);
            setCartItems(updatedCartItems);
            setHasItems(updatedCartItems.length > 0);
            Swal.fire('Sucesso', 'Item removido do carrinho', 'success');
        } catch (error) {
            console.error('Erro ao remover item do carrinho:', error);
            Swal.fire('Erro', 'Não foi possível remover o item do carrinho', 'error');
        }
    };

    const fetchCartItems = async () => {
        try {
            const response = await axios.get('/api/cart');
            setCartItems(response.data);
            setHasItems(response.data.length > 0);
        } catch (error) {
            console.error('Erro ao buscar itens do carrinho:', error);
        }
    };

    useEffect(() => {
        fetchCartItems();
    }, []);

    const modalAnimation = useSpring({
        transform: modalIsOpen ? 'translateX(0%)' : 'translateX(100%)',
        opacity: modalIsOpen ? 1 : 0,
    });

    return (
        <>
            <div className="flex justify-center items-center gap-10 relative">
                <button onClick={openModal} className="bg-white h-12 w-12 flex justify-center items-center rounded-full relative">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M0 24C0 10.7 10.7 0 24 0L69.5 0c22 0 41.5 12.8 50.6 32l411 0c26.3 0 45.5 25 38.6 50.4l-41 152.3c-8.5 31.4-37 53.3-69.5 53.3l-288.5 0 5.4 28.5c2.2 11.3 12.1 19.5 23.6 19.5L488 336c13.3 0 24 10.7 24 24s-10.7 24-24 24l-288.3 0c-34.6 0-64.3-24.6-70.7-58.5L77.4 54.5c-.7-3.8-4-6.5-7.9-6.5L24 48C10.7 48 0 37.3 0 24zM128 464a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm336-48a48 48 0 1 1 0 96 48 48 0 1 1 0-96z"/></svg>
                    {hasItems && (
                        <div className="absolute top-0 right-0 bg-red-500 text-white text-xs w-4 h-4 flex justify-center items-center rounded-full">
                            +
                        </div>
                    )}
                </button>
            </div>

            <animated.div isOpen={modalIsOpen}
                onRequestClose={closeModal} style={modalAnimation} className="z-10 fixed right-0 top-0 lg:w-1/4 w-full h-full bg-white shadow-lg p-4 overflow-y-auto">
                <div className="flex justify-between mb-[20px]">
                    <h2 className="text-[20px] font-bold">Carrinho</h2>

                    <button
                        onClick={closeModal}
                    >
                        <IoIosCloseCircle className="text-bfcblue text-[34px] hover:text-red-500 transition-[.2s]" />
                    </button>
                </div>
                {cartItems.length === 0 ? (
                    <>
                        <p>Seu carrinho está vazio.</p>
                        <Link href="/loja" className="text-bfcblue">Visite a loja para adicionar um produto.</Link>
                    </>

                ) : (
                    <div>
                        {cartItems.map((item) => (
                            <div key={item.id} className="border-b py-2">
                                <div className="flex gap-[20px]">
                                    <img className="rounded-xl w-[100px] h-[100px] object-cover" src={`/uploads/${item.img}`} />
                                    <div className="flex flex-col justify-between gap-[10px]">
                                        {item.name}
                                        <button
                                            onClick={() => removeItemFromCart(item.product_id)}
                                            className="flex rounded-full items-center gap-2  py-1 px-2 rounded bg-red-500 text-[#fff]"
                                        >
                                            <RiDeleteBin6Line />
                                            Remover
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <Link href="/pagamento">
                            <button
                                className="w-[100%] font-semibold mt-4 transition-[.2s] bg-[#35bbed] text-white py-[14px] px-4 rounded-full hover:bg-[#1e3a8a]"
                            >
                                Ir para Pagamento
                            </button>
                        </Link>
                    </div>
                )}

            </animated.div>
        </>
    );
};

export default CartModal;
