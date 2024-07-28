import React, { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';
import axios from 'axios';
import Swal from 'sweetalert2';

export default function HeroProduct() {
    const { props } = usePage();
    const { id } = props;
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [cartItems, setCartItems] = useState([]);
    const [cartOpen, setCartOpen] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`/api/produtos/loja/${id}`);
                setProduct(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Erro ao buscar produto:', error);
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const addToCart = async () => {
        try {
            const response = await axios.post('/api/cart/add', {
                product_id: id,
                quantity: 1,
            });
            Swal.fire('Sucesso', response.data.message, 'success');
            fetchCartItems();  // Atualiza o carrinho após adicionar o item
        } catch (error) {
            console.error('Erro ao adicionar ao carrinho:', error);
            Swal.fire('Erro', 'Não foi possível adicionar ao carrinho', 'error');
        }
    };

    const fetchCartItems = async () => {
        try {
            const response = await axios.get('/api/cart');
            setCartItems(response.data);
        } catch (error) {
            console.error('Erro ao buscar itens do carrinho:', error);
        }
    };

    const toggleCart = () => {
        if (!cartOpen) {
            fetchCartItems();
        }
        setCartOpen(!cartOpen);
    };

    return (
        <section>
            {loading ? (
                <div>carregando...</div>
            ) : (
                product && (
                    <div>
                        <h1 className="font-criteria">{product.name}</h1>
                        <h1 className="font-criteria">{product.value}</h1>
                        <button onClick={addToCart} className="btn-add-to-cart">
                            Adicionar ao Carrinho
                        </button>
                    </div>
                )
            )}
            <button onClick={toggleCart} className="btn-view-cart">
                {cartOpen ? 'Fechar Carrinho' : 'Ver Carrinho'}
            </button>
            {cartOpen && (
                <div className="cart-modal">
                    <h2>Carrinho</h2>
                    {cartItems.length === 0 ? (
                        <p>Seu carrinho está vazio.</p>
                    ) : (
                        <ul>
                            {cartItems.map((item) => (
                                <li key={item.id}>
                                    {item.product_id} - Quantidade: {item.quantity}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            )}
        </section>
    );
}
