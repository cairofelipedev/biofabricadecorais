import React, { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';
import axios from 'axios';
import Swal from 'sweetalert2';
import CarroucelProducts from "@/Components/Loja/Product/CarroucelProducts";

export default function HeroProduct() {
    const { props } = usePage();
    const { id } = props;
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [cartItems, setCartItems] = useState([]);
    const [showDates, setShowDates] = useState(false); // Estado para controlar a visibilidade das datas

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`/api/produtos/loja/${id}`);
                setProduct(response.data);
                setLoading(false);
                console.log(response.data);
            } catch (error) {
                console.error('Erro ao buscar produto:', error);
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const addToCart = async () => {
        try {
            const response = await axios.get('/api/cart');
            // const cartItems = response.data.items;

            const addItemResponse = await axios.post('/api/cart/add', {
                product_id: id,
                quantity: 1,
            });
            Swal.fire('Sucesso', addItemResponse.data.message, 'success');
            window.location.reload();
            // Verifica se o carrinho está vazio
            // if (cartItems.length === 0) {
                // Se estiver vazio, adiciona o produto
                // const addItemResponse = await axios.post('/api/cart/add', {
                //     product_id: id,
                //     quantity: 1,
                // });
                // Swal.fire('Sucesso', addItemResponse.data.message, 'success');
                // window.location.reload();
            // } else {
                // Se não estiver vazio, verifica se o produto já está no carrinho
                // const productInCart = cartItems.find(item => item.product_id == id);
                // if (productInCart) {
                //     Swal.fire('Info', 'Produto já está no carrinho', 'info');
                // } else {
                    // Adiciona o produto ao carrinho
            //         const addItemResponse = await axios.post('/api/cart/add', {
            //             product_id: id,
            //             quantity: 1,
            //         });
            //         Swal.fire('Sucesso', addItemResponse.data.message, 'success');
            //     }
            // }
        } catch (error) {
            console.error('Erro ao verificar ou adicionar ao carrinho:', error);
            Swal.fire('Erro', 'Não foi possível verificar ou adicionar ao carrinho', 'error');
        }
    };

    return (
        <>
            <section className="container mx-auto p-4 pt-32">
                {loading ? (
                    <div className="text-center">carregando...</div>
                ) : (
                    product && (
                        <div className="bg-white rounded p-6">
                            <div className="lg:grid lg:grid-cols-2 lg:gap-10">
                                <div className="lg:grid lg:grid-cols-5 gap-3 ">
                                    <div className="col-span-3 mb-2 h-[100%]">
                                        <img className="rounded-xl w-full object-cover " src={`/uploads/${product.img}`} />
                                    </div>
                                    <div className="col-span-2 order-last md:order-first ">
                                        <CarroucelProducts images={product.images} />
                                    </div>
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div className="pt-5">
                                        <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
                                        <p className="text-2xl font-bold mb-4 text-bfcblue">R$ {product.value}</p>
                                        <p className="mb-4 text-[#787878] text-[15px]">{product.description}</p>
                                        
                                        {/* Condicionalmente renderize o botão e a tabela de datas se o produto for do tipo 1 */}
                                        {product.type == 1 && (
                                            <>
                                                <button
                                                    onClick={() => setShowDates(!showDates)}
                                                    className="bg-bfcblue transition-[.2s] text-white mt-[10px] py-[10px] px-[20px] font-semibold rounded-full hover:bg-[#35bbed] mr-2"
                                                >
                                                    {showDates ? 'Ocultar Datas Disponíveis' : 'Visualizar Datas Disponíveis'}
                                                </button>
                                                
                                                {showDates && (
                                                    <div className="mt-4">
                                                        <h2 className="text-xl font-bold mb-2">Datas Disponíveis</h2>
                                                        <table className="min-w-full divide-y divide-gray-200">
                                                            <thead>
                                                                <tr>
                                                                    <th className="px-6 py-3 bg-gray-100 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data</th>
                                                                    <th className="px-6 py-3 bg-gray-100 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vagas Disponíveis</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody className="bg-white divide-y divide-gray-200">
                                                                {product.reservas_disponiveis.map((reserva, index) => (
                                                                    <tr key={index}>
                                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{reserva.date}</td>
                                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{reserva.total_vacancies}</td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                )}
                                            </>
                                        )}

                                        <button
                                            onClick={addToCart}
                                            className="bg-bfcblue transition-[.2s] text-white mt-[10px] py-[10px] px-[20px] font-semibold rounded-full hover:bg-[#35bbed] mr-2"
                                        >
                                            + Adicionar ao Carrinho
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                )}
            </section>
        </>
    );
}
