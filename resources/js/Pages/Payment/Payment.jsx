import React, { useEffect, useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import axios from 'axios';
import Swal from 'sweetalert2';
import { Head, usePage } from '@inertiajs/react';
import PagSeguroScript from '@/Components/PagSeguroScript';
import Modal from 'react-modal';

export default function HeroProduct() {
    const { props } = usePage();
    const { recaptchaSiteKey, publiKey } = props;

    const RECAPTCHA_SITE_KEY = recaptchaSiteKey;
    const PUBLIC_KEY_PAGSEGURO = publiKey;
    console.log(PUBLIC_KEY_PAGSEGURO);

    const [cartItems, setCartItems] = useState([]);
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
    const [pixData, setPixData] = useState(null);
    const [recaptchaValue, setRecaptchaValue] = useState(null);
    const [encrypted, setEncrypted] = useState(null);

    const [modalIsOpen, setModalIsOpen] = useState(false);

    const fetchCartItems = async () => {
        try {
            const response = await axios.get('/api/cart');
            setCartItems(response.data.items);
            if (response.data.items.length > 0) {
                setPaymentData(prevData => ({
                    ...prevData,
                    cart_id: response.data.items[0].id
                }));
            }
        } catch (error) {
            console.error('Erro ao buscar itens do carrinho:', error);
        }
    };

    useEffect(() => {
        fetchCartItems();
    }, []);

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

    const handleRecaptchaChange = (value) => {
        setRecaptchaValue(value);
    };

    const handlePaymentSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        if (!recaptchaValue) {
            Swal.fire('Erro', 'Por favor, complete o reCAPTCHA.', 'error');
            setIsSubmitting(false);
            return;
        }

        try {
            let dataToSend = { ...paymentData };

            if (paymentData.type === '3') {
                // Criptografa os dados do cartão
                const card = PagSeguro.encryptCard({
                    publicKey: PUBLIC_KEY_PAGSEGURO,
                    holder: paymentData.name,
                    number: paymentData.number,
                    expMonth: paymentData.exp_month,
                    expYear: paymentData.exp_year,
                    securityCode: paymentData.security_code
                });

                if (card.hasErrors) {
                    throw new Error('Erro na criptografia do cartão');
                }

                const encryptedCard = card.encryptedCard;
                setEncrypted(encryptedCard);

                // Adiciona os dados criptografados ao payload
                dataToSend = {
                    type: paymentData.type,
                    encrypted: encryptedCard,
                    address: paymentData.address,
                    cart_id: paymentData.cart_id,
                    cpf_cnpj: paymentData.cpf_cnpj,
                    email: paymentData.email,
                };
            } else {
                // Remove as informações desnecessárias para tipos 1 e 2
                delete dataToSend.number;
                delete dataToSend.exp_month;
                delete dataToSend.exp_year;
                delete dataToSend.security_code;
            }

            // Envia o dataToSend (securePaymentData se type for 3, ou paymentData padrão)
            const response = await axios.post('/api/bookings/pagar', {
                ...dataToSend,
                recaptcha: recaptchaValue
            });

            if (response.status === 200) {
                setPixData(response.data);

                if (paymentData.type === '1') {
                    setSuccessMessage('Efetue o pagamento do PIX abaixo');
                }

                if (paymentData.type === '2') {
                    setSuccessMessage('Efetue o pagamento do Boleto abaixo');
                }
                if (paymentData.type === '3') {
                    setSuccessMessage('Pagamento realizado com sucesso!');
                }
                
                setErrorMessage('');
                setModalIsOpen(true);
            } else {
                throw new Error('Erro no pagamento');
            }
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

    const closeModal = () => {
        setModalIsOpen(false);
    };

    return (
        <>
            <Head title="Pagamento" />
            <PagSeguroScript />
            <section className="lg:grid lg:grid-cols-2 mx-auto lg:gap-10 lg:h-screen">
                <div className="lg:pl-72 pt-5 px-4">
                    <div className="flex justify-between items-center">
                        <img src="/logo.png" alt="Logo" />
                        <h2 className="text-2xl font-bold text-bfcblue">Pagamento</h2>
                    </div>
                    <form onSubmit={handlePaymentSubmit} className="space-y-4 mt-4">
                        <input type="hidden" name="cart_id" value={paymentData.cart_id} />

                        <div>
                            <label className="text-lg font-medium text-gray-900">Forma de Pagamento</label>
                            <select
                                name="type"
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-bfcblue focus:border-bfcblue sm:text-sm"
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
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-bfcblue focus:border-bfcblue sm:text-sm"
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
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-bfcblue focus:border-bfcblue sm:text-sm"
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
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-bfcblue focus:border-bfcblue sm:text-sm"
                                value={paymentData.cpf_cnpj}
                                onChange={handlePaymentChange}
                            />
                            {errors.cpf_cnpj && <div className="text-red-600">{errors.cpf_cnpj}</div>}
                        </div>

                        {/* Campos de Endereço */}
                        <h3 className="text-lg font-medium text-gray-900">Endereço</h3>
                        <div className="grid grid-cols-2 gap-5">
                            {['street', 'bairro', 'complement', 'number', 'city', 'state', 'cep'].map((field) => {
                                const labels = {
                                    street: 'Rua',
                                    bairro: 'Bairro',
                                    complement: 'Complemento',
                                    number: 'Número',
                                    city: 'Cidade',
                                    state: 'Estado',
                                    cep: 'CEP'
                                };

                                const estadosBrasil = [
                                    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA',
                                    'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
                                ];

                                return (
                                    <div key={field}>
                                        <label className="block text-sm font-medium text-gray-700">
                                            {labels[field]} {/* Exibir o label em português */}
                                        </label>

                                        {field === 'state' ? ( // Se o campo for "state", renderiza um select
                                            <select
                                                name={`address.${field}`}
                                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-bfcblue focus:border-bfcblue sm:text-sm"
                                                value={paymentData.address[field]}
                                                onChange={handlePaymentChange}
                                            >
                                                <option value="">Selecione um estado</option> {/* Opção padrão vazia */}
                                                {estadosBrasil.map((estado) => (
                                                    <option key={estado} value={estado}>
                                                        {estado}
                                                    </option>
                                                ))}
                                            </select>
                                        ) : (
                                            <input
                                                type="text"
                                                name={`address.${field}`}
                                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-bfcblue focus:border-bfcblue sm:text-sm"
                                                value={paymentData.address[field]}
                                                onChange={handlePaymentChange}
                                                inputMode={field === 'cep' ? 'numeric' : 'text'}
                                                onKeyPress={field === 'cep' ? (e) => {
                                                    if (!/[0-9]/.test(e.key)) {
                                                        e.preventDefault();
                                                    }
                                                } : null}
                                            />
                                        )}

                                        {errors[`address.${field}`] && (
                                            <div className="text-red-600">
                                                {errors[`address.${field}`]}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        {/* Campos de Cartão de Crédito */}
                        {paymentData.type === '3' && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Número do Cartão</label>
                                    <input
                                        type="text"
                                        name="number"
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-bfcblue focus:border-bfcblue sm:text-sm"
                                        value={paymentData.number}
                                        onChange={handlePaymentChange}
                                    />
                                    {errors.number && <div className="text-red-600">{errors.number}</div>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Data de Expiração</label>
                                    <div className="flex space-x-4">
                                        <input
                                            type="text"
                                            name="exp_month"
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-bfcblue focus:border-bfcblue sm:text-sm"
                                            value={paymentData.exp_month}
                                            onChange={handlePaymentChange}
                                            placeholder="MM"
                                        />
                                        <input
                                            type="text"
                                            name="exp_year"
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-bfcblue focus:border-bfcblue sm:text-sm"
                                            value={paymentData.exp_year}
                                            onChange={handlePaymentChange}
                                            placeholder="YY"
                                        />
                                    </div>
                                    {errors.exp_month && <div className="text-red-600">{errors.exp_month}</div>}
                                    {errors.exp_year && <div className="text-red-600">{errors.exp_year}</div>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Código de Segurança</label>
                                    <input
                                        type="text"
                                        name="security_code"
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-bfcblue focus:border-bfcblue sm:text-sm"
                                        value={paymentData.security_code}
                                        onChange={handlePaymentChange}
                                    />
                                    {errors.security_code && <div className="text-red-600">{errors.security_code}</div>}
                                </div>
                            </>
                        )}

                        <div className="mt-4">
                            <ReCAPTCHA
                                sitekey={RECAPTCHA_SITE_KEY}
                                onChange={handleRecaptchaChange}
                            />
                        </div>

                        <button
                            type="submit"
                            className={`mt-4 w-full bg-bfcblue text-white py-2 px-4 rounded-md ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Processando...' : 'Finalizar Pagamento'}
                        </button>
                        {errorMessage && <div className="text-red-600">{errorMessage}</div>}
                        {/* {successMessage && <div className="text-green-600">{successMessage}</div>} */}
                    </form>
                    {/* Exibição do QR Code do Pix */}
                    {/* {paymentData.type == '1' && pixData && (
                        <div className="mt-8">
                            <h3 className="text-lg font-medium text-gray-900">QR Code Pix</h3>
                            <img src={`${pixData.qrcode}`} alt="QR Code Pix" />
                            <p className="mt-2">Copie o código abaixo para pagamento:</p>
                            <textarea
                                className="mt-2 p-2 w-full border border-gray-300 rounded-md"
                                readOnly
                                value={pixData.qrcode_text}
                            />
                        </div>
                    )}

                    {paymentData.type == '2' && pixData && (
                        <div className="mt-8">
                            <h3 className="text-lg font-medium text-gray-900">Pague o Boleto</h3>
                            <img src={`${pixData.boleto_png}`} alt="QR Code Pix" />
                            <p className="mt-2">Copie o código abaixo para pagamento:</p>
                            <textarea
                                className="mt-2 p-2 w-full border border-gray-300 rounded-md"
                                readOnly
                                value={pixData.barcode}
                            />
                        </div>
                    )} */}
                </div>
                <div className="bg-gray-100 lg:pr-72 pt-5  lg:pl-10 px-5">
                    <div className="flex justify-between items-center">
                        <img src="/pagseguro-logo.png" alt="Logo" className={`w-40`} />
                        <h2 className="lg:text-2xl text-lg font-bold text-bfcblue">Compra 100% Segura</h2>
                    </div>
                    {cartItems.length === 0 ? (
                        <p>Seu carrinho está vazio.</p>
                    ) : (
                        <ul>
                            {cartItems.map((item) => (
                                <div key={item.id} className="border-b py-2 pt-20">
                                    <div className="flex justify-between items-center">
                                        <img className="rounded-xl w-40 object-cover" src={`/uploads/${item.img}`} />
                                        <h1 className="text-xl">{item.name} - 1x</h1>
                                    </div>
                                </div>
                            ))}
                        </ul>
                    )}
                </div>
            </section>
            <Modal
                isOpen={modalIsOpen}
                onRequestClose={closeModal}
            >
                <button onClick={closeModal} className="close-button">Fechar</button>

                {successMessage && <div className="text-green-600">{successMessage}</div>}

                {paymentData.type == '1' && pixData && (
                    <div className="mt-8">
                        <h3 className="text-lg font-medium text-gray-900">QR Code Pix</h3>
                        <img src={`${pixData.qrcode}`} alt="QR Code Pix" />
                        <p className="mt-2">Copie o código abaixo para pagamento:</p>
                        <textarea
                            className="mt-2 p-2 w-full border border-gray-300 rounded-md"
                            readOnly
                            value={pixData.qrcode_text}
                        />
                    </div>
                )}

                {paymentData.type == '2' && pixData && (
                    <div className="mt-8">
                        <h3 className="text-lg font-medium text-gray-900">Pague o Boleto</h3>
                        <img src={`${pixData.boleto_png}`} alt="Boleto" />
                        <p className="mt-2">Copie o código abaixo para pagamento:</p>
                        <textarea
                            className="mt-2 p-2 w-full border border-gray-300 rounded-md"
                            readOnly
                            value={pixData.barcode}
                        />
                    </div>
                )}
            </Modal>
        </>
    );
}
