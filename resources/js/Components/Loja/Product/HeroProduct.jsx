import React, { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';
import axios from 'axios';
import Swal from 'sweetalert2';
import Modal from 'react-modal';
import Hero from '@/Components/Loja/Hero/HeroShop';

export default function HeroProduct() {
    const { props } = usePage();
    const { id } = props;
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [cartItems, setCartItems] = useState([]);
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [showPaymentForm, setShowPaymentForm] = useState(false);
    const [paymentData, setPaymentData] = useState({
        type: '',
        cart_id: '',
        name: '',
        email: '',
        cpf_cnpj: '',
        address: {
            street: '',
            bairro: '',
            complement: '',
            number: '',
            city: '',
            state: '',
            cep: '',
        },
        number: '',
        exp_month: '',
        exp_year: '',
        security_code: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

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
            const response = await axios.get('/api/cart');
            if (response.data.length === 0) {
                // Nenhum carrinho existente, adicionar item ao carrinho
                const addItemResponse = await axios.post('/api/cart/add', {
                    product_id: id,
                    quantity: 1,
                });
                Swal.fire('Sucesso', addItemResponse.data.message, 'success');
                fetchCartItems(); // Recarregar itens do carrinho para obter o ID
            } else {
                // Carrinho já existe, apenas abrir o modal
                Swal.fire('Info', 'Produto já está no carrinho', 'info');
                fetchCartItems(); // Recarregar itens do carrinho para obter o ID
            }
            setModalIsOpen(true);
        } catch (error) {
            console.error('Erro ao verificar ou adicionar ao carrinho:', error);
            Swal.fire('Erro', 'Não foi possível verificar ou adicionar ao carrinho', 'error');
        }
    };

    const fetchCartItems = async () => {
        try {
            const response = await axios.get('/api/cart');
            setCartItems(response.data);
            if (response.data.length > 0) {
                // Atualizar o cart_id em paymentData
                setPaymentData(prevData => ({
                    ...prevData,
                    cart_id: response.data[0].id // Assumindo que o cart_id está no primeiro item
                }));
            }
        } catch (error) {
            console.error('Erro ao buscar itens do carrinho:', error);
        }
    };

    const openModal = () => {
        fetchCartItems();
        setModalIsOpen(true);
    };

    const closeModal = () => {
        setModalIsOpen(false);
    };

    const handlePaymentClick = () => {
        // O cart_id já foi definido em fetchCartItems
        setShowPaymentForm(true);
    };

    const handlePaymentChange = (e) => {
        const { name, value } = e.target;
        if (name.includes('address.')) {
            const addressField = name.split('.')[1];
            setPaymentData(prevData => ({
                ...prevData,
                address: {
                    ...prevData.address,
                    [addressField]: value
                }
            }));
        } else {
            setPaymentData(prevData => ({
                ...prevData,
                [name]: value
            }));
        }
    };

    const handlePaymentSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const response = await axios.post('/api/bookings/pagar', paymentData);
            setErrors({});
            setSuccessMessage('Pagamento realizado com sucesso!');
            setErrorMessage('');
            Swal.fire('Sucesso', 'Pagamento realizado com sucesso!', 'success');
            closeModal();
        } catch (error) {
            if (error.response && error.response.data.errors) {
                setErrors(error.response.data.errors);
            }
            setErrorMessage('Erro ao processar pagamento.');
            Swal.fire('Erro', 'Erro ao processar pagamento.', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <Hero />
            <section className="container mx-auto p-4">
                {loading ? (
                    <div className="text-center">carregando...</div>
                ) : (
                    product && (
                        <div className="bg-white shadow-md rounded p-6">
                            <h1 className="text-2xl font-bold mb-4">{product.name}</h1>
                            <p className="text-lg font-semibold mb-4">{product.value}</p>
                            <button onClick={addToCart} className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-700 mr-2">
                                Adicionar ao Carrinho
                            </button>
                            <button onClick={openModal} className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-700">
                                Ver Carrinho
                            </button>
                        </div>
                    )
                )}
                <Modal
                    isOpen={modalIsOpen}
                    onRequestClose={closeModal}
                    className="fixed right-0 top-0 w-1/3 h-full bg-white shadow-lg p-4 overflow-y-auto"
                    overlayClassName="fixed inset-0 bg-black bg-opacity-50"
                >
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
                    <button onClick={closeModal} className="mt-4 bg-red-500 text-white py-2 px-4 rounded hover:bg-red-700">
                        Fechar Carrinho
                    </button>
                    <button onClick={handlePaymentClick} className="mt-4 bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700">
                        Ir para Pagamento
                    </button>

                    {showPaymentForm && (
                        <form onSubmit={handlePaymentSubmit} className="space-y-4 mt-4">
                            <input type="hidden" name="cart_id" value={paymentData.cart_id} />

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Forma de Pagamento</label>
                                <select
                                    name="type"
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    value={paymentData.type}
                                    onChange={handlePaymentChange}
                                >
                                    <option value="" disabled>Selecione</option>
                                    <option value="1">Pix</option>
                                    <option value="2">Boleto</option>
                                    <option value="3">Cartão de Crédito</option>
                                </select>
                                {errors.type && <div className="text-red-600">{errors.type}</div>}
                            </div>

                            {/* Campos de Dados Pessoais */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Nome</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    value={paymentData.name}
                                    onChange={handlePaymentChange}
                                />
                                {errors.name && <div className="text-red-600">{errors.name}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    value={paymentData.email}
                                    onChange={handlePaymentChange}
                                />
                                {errors.email && <div className="text-red-600">{errors.email}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">CPF/CNPJ</label>
                                <input
                                    type="text"
                                    name="cpf_cnpj"
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    value={paymentData.cpf_cnpj}
                                    onChange={handlePaymentChange}
                                />
                                {errors.cpf_cnpj && <div className="text-red-600">{errors.cpf_cnpj}</div>}
                            </div>

                            {/* Campos de Endereço */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Rua</label>
                                <input
                                    type="text"
                                    name="address.street"
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    value={paymentData.address.street}
                                    onChange={handlePaymentChange}
                                />
                                {errors.address?.street && <div className="text-red-600">{errors.address.street}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Bairro</label>
                                <input
                                    type="text"
                                    name="address.bairro"
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    value={paymentData.address.bairro}
                                    onChange={handlePaymentChange}
                                />
                                {errors.address?.bairro && <div className="text-red-600">{errors.address.bairro}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Complemento</label>
                                <input
                                    type="text"
                                    name="address.complement"
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    value={paymentData.address.complement}
                                    onChange={handlePaymentChange}
                                />
                                {errors.address?.complement && <div className="text-red-600">{errors.address.complement}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Número</label>
                                <input
                                    type="text"
                                    name="address.number"
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    value={paymentData.address.number}
                                    onChange={handlePaymentChange}
                                />
                                {errors.address?.number && <div className="text-red-600">{errors.address.number}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Cidade</label>
                                <input
                                    type="text"
                                    name="address.city"
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    value={paymentData.address.city}
                                    onChange={handlePaymentChange}
                                />
                                {errors.address?.city && <div className="text-red-600">{errors.address.city}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Estado</label>
                                <input
                                    type="text"
                                    name="address.state"
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    value={paymentData.address.state}
                                    onChange={handlePaymentChange}
                                />
                                {errors.address?.state && <div className="text-red-600">{errors.address.state}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">CEP</label>
                                <input
                                    type="text"
                                    name="address.cep"
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    value={paymentData.address.cep}
                                    onChange={handlePaymentChange}
                                />
                                {errors.address?.cep && <div className="text-red-600">{errors.address.cep}</div>}
                            </div>

                            {/* Campos de Cartão de Crédito */}
                            {paymentData.type === '3' && (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Número do Cartão</label>
                                        <input
                                            type="text"
                                            name="number"
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            value={paymentData.number}
                                            onChange={handlePaymentChange}
                                        />
                                        {errors.number && <div className="text-red-600">{errors.number}</div>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Mês de Expiração</label>
                                        <input
                                            type="text"
                                            name="exp_month"
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            value={paymentData.exp_month}
                                            onChange={handlePaymentChange}
                                        />
                                        {errors.exp_month && <div className="text-red-600">{errors.exp_month}</div>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Ano de Expiração</label>
                                        <input
                                            type="text"
                                            name="exp_year"
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            value={paymentData.exp_year}
                                            onChange={handlePaymentChange}
                                        />
                                        {errors.exp_year && <div className="text-red-600">{errors.exp_year}</div>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Código de Segurança</label>
                                        <input
                                            type="text"
                                            name="security_code"
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            value={paymentData.security_code}
                                            onChange={handlePaymentChange}
                                        />
                                        {errors.security_code && <div className="text-red-600">{errors.security_code}</div>}
                                    </div>
                                </>
                            )}

                            <button
                                type="submit"
                                className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-700"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Enviando...' : 'Pagar'}
                            </button>
                            {successMessage && <div className="text-green-600 mt-4">{successMessage}</div>}
                            {errorMessage && <div className="text-red-600 mt-4">{errorMessage}</div>}
                        </form>
                    )}
                </Modal>
            </section>
        </>

    );
}
