import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { Head, usePage } from '@inertiajs/react';
import PagSeguroScript from '@/Components/PagSeguroScript';
import Modal from 'react-modal';
import { FaDownload } from 'react-icons/fa';

export default function Payment() {
    const { props } = usePage();
    const { publiKey } = props;
    const PUBLIC_KEY_PAGSEGURO = publiKey;
    const [totalValue, setTotalValue] = useState(0);
    const [totalValueWithInterest, setTotalValueWithInterest] = useState(0); // Novo estado para valor com juros
    const [cartItems, setCartItems] = useState([]);
    const [paymentData, setPaymentData] = useState({
        type: '',
        cart_id: '',
        name: '',
        email: '',
        cpf_cnpj: '',
        installments: '',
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
    const [encrypted, setEncrypted] = useState(null);
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    const calculateTotalWithInterest = (totalValue, installments) => {
        const interestRates = {
            1: 0.0658,
            2: 0.1249,
            3: 0.1426,
            4: 0.1605,
            5: 0.1787
        };

        const interest = interestRates[installments] || 0;

        return +(totalValue * (1 + interest)).toFixed(2); // Arredonda para 2 casas decimais
    };

    const fetchCartItems = async () => {
        try {
            const response = await axios.get('/api/cart');
            setCartItems(response.data.items);
            if (response.data.items.length > 0) {
                setPaymentData(prevData => ({
                    ...prevData,
                    cart_id: response.data.cart_id
                }));
                setTotalValue(response.data.total_value); // Armazenar o valor total do carrinho
                setTotalValueWithInterest(response.data.total_value); // Inicializar o valor com juros
                console.log(response.data.items);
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

            // Se o campo alterado for o número de parcelas, recalcule o valor com juros
            if (name === 'installments') {
                const installments = parseInt(value, 10);
                const totalWithInterest = calculateTotalWithInterest(totalValue, installments);
                setTotalValueWithInterest(totalWithInterest);
            }
        }
    };

    const handlePaymentSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            let dataToSend = { ...paymentData, totalValue: totalValueWithInterest };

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
                    ...dataToSend,
                    encrypted: encryptedCard,
                    address: paymentData.address,
                    installments: paymentData.installments, // Passando o número de parcelas
                    cart_id: paymentData.cart_id,
                    cpf_cnpj: paymentData.cpf_cnpj,
                    email: paymentData.email,
                    name: paymentData.name,
                };
            } else {
                // Remove as informações desnecessárias para tipos 1 e 2
                delete dataToSend.number;
                delete dataToSend.exp_month;
                delete dataToSend.exp_year;
                delete dataToSend.security_code;
                delete dataToSend.installments;
            }

            // Envia o dataToSend (securePaymentData se type for 3, ou paymentData padrão)
            // const response = await axios.post('/api/bookings/pagar', {
            //     ...dataToSend,
            //     recaptcha: recaptchaValue
            // });

            const response = await axios.post('/api/bookings/pagar', {
                ...dataToSend
            });


            if (response.status === 200) {
                setPixData(response.data);
                setSuccessMessage('Pagamento realizado com sucesso!');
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

    const handleCopyToClipboard = () => {
        navigator.clipboard.writeText(pixData.qrcode_text)
            .then(() => setCopied(true))
            .catch(err => console.error('Failed to copy: ', err));
    };

    const [formData, setFormData] = useState({
        nomeEvento: '',
        dataInicio: '',
        horaInicio: '',
        dataFinal: '',
        localEvento: 'Pernambuco',
        descricao: '',
        participantes: []
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleParticipantChange = (index, field, value) => {
        const newParticipants = [...formData.participantes];
        newParticipants[index] = {
            ...newParticipants[index],
            dados: {
                ...newParticipants[index]?.dados,
                [field]: value
            }
        };
        setFormData({ ...formData, participantes: newParticipants });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Pega o nome do primeiro item do carrinho (assumindo que há apenas um produto)
        const nomeDoProduto = cartItems.length > 0 ? cartItems[0].name : 'Evento Sem Nome';

        const finalData = {
            cart_id: paymentData.cart_id, // Adiciona o cart_id aqui
            nomeEvento: nomeDoProduto,
            dataInicio: formData.dataInicio,
            horaInicio: formData.horaInicio,
            dataFinal: formData.dataInicio,
            localEvento: formData.localEvento,
            descricao: formData.descricao,
            participantes: formData.participantes.map((participant, index) => ({
                dados: {
                    numeroInscricao: String(index + 1).padStart(3, '0'),
                    nome: participant?.dados?.nome || '',
                    cpf: participant?.dados?.cpf || '',
                    dataNascimento: participant?.dados?.dataNascimento || '',
                    email: participant?.dados?.email || '',
                    telefone: participant?.dados?.telefone || '',
                    estrangeiro: 'N',
                    numeroPassaporte: '',
                    nacionalidade: ''
                }
            }))
        };

        console.log('Dados sendo enviados:', finalData);

        // Altere o endpoint para /salvar-seguro
        axios.post('/api/salvar-seguro', finalData)
            .then(response => {
                console.log('Seguro salvo com sucesso:', response.data);
                // Adicione feedback visual para o usuário se necessário
                Swal.fire('Sucesso!', 'Dados dos turistas salvos com sucesso.', 'success');
            })
            .catch(error => {
                console.error('Erro ao salvar seguro:', error);
                // Mostra erro detalhado para desenvolvimento
                Swal.fire('Erro!', `Falha ao salvar: ${error.response?.data?.message || error.message}`, 'error');
            });
    };

    return (
        <>
            <Head title="Pagamento" />
            <PagSeguroScript />
            <section className="lg:grid lg:grid-cols-2 mx-auto lg:gap-10 lg:h-screen">
                <div className="lg:pl-72 pt-5 px-4 pb-10">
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
                                            {labels[field]}
                                        </label>

                                        {field === 'state' ? (
                                            <select
                                                name={`address.${field}`}
                                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-bfcblue focus:border-bfcblue sm:text-sm"
                                                value={paymentData.address[field]}
                                                onChange={handlePaymentChange}
                                            >
                                                <option value="">Selecione um estado</option>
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
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Parcelas</label>
                                    <select
                                        name="installments"
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-bfcblue focus:border-bfcblue sm:text-sm"
                                        value={paymentData.installments || ''}
                                        onChange={handlePaymentChange}
                                        required
                                    >
                                        <option value="" disabled>Selecione o número de parcelas</option>
                                        {Array.from({ length: 12 }, (_, i) => (
                                            <option key={i + 1} value={i + 1}>
                                                {i + 1}x
                                            </option>
                                        ))}
                                    </select>
                                    {errors.installments && <div className="text-red-600">{errors.installments}</div>}
                                </div>

                                {/* Exibir o valor total com juros */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Valor Total com Juros</label>
                                    <input
                                        type="text"
                                        readOnly
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-bfcblue focus:border-bfcblue sm:text-sm"
                                        value={`R$ ${totalValueWithInterest.toFixed(2)}`}
                                    />
                                </div>
                            </>
                        )}

                        {/* <div className="mt-4">
                            <ReCAPTCHA
                                sitekey={RECAPTCHA_SITE_KEY}
                                onChange={handleRecaptchaChange}
                            />
                        </div> */}

                        <button
                            type="submit"
                            className={`mt-4 w-full bg-bfcblue text-white py-2 px-4 rounded-md ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Processando...' : 'Finalizar Pagamento'}
                        </button>
                        {errorMessage && <div className="text-red-600">{errorMessage}</div>}
                    </form>
                </div>
                <div className="bg-gray-100 lg:pr-72 pt-5  lg:pl-10 px-5">
                    <div className="lg:flex justify-between items-center">
                        <img src="/pagseguro-logo.png" alt="Logo" className={`w-40`} />
                        <h2 className="lg:text-2xl text-lg font-bold text-bfcblue">Compra 100% Segura</h2>
                    </div>
                    {cartItems.length === 0 ? (
                        <p>Seu carrinho está vazio.</p>
                    ) : (
                        <ul>
                            {cartItems.map((item) => (
                                <div key={item.id} className="border-b py-2">
                                    <div className="flex gap-[20px]">
                                        <img className="w-[100px] h-[100px] object-cover object-center" src={`/uploads/${item.img}`} alt={item.name} />
                                        <div className="flex flex-col justify-between">
                                            <h3 className="text-lg font-bold">{item.name}</h3>
                                            <p className="text-sm text-gray-500">Valor: R$ {item.value}</p>
                                            <p className="text-sm text-gray-500">Quantidade: {item.quantity}</p>
                                        </div>
                                    </div>

                                    {item.type == 1 && (
                                        <div className="mt-4">
                                            <form onSubmit={handleSubmit}>
                                                <input type="hidden" name="nomeEvento" value={item.name} />
                                                <input type="hidden" name="descricao" value={item.description} />

                                                <div>
                                                    <label htmlFor="dataInicio" className="block text-sm font-medium text-gray-700">Data Início</label>
                                                    <input
                                                        type="date"
                                                        name="dataInicio"
                                                        id="dataInicio"
                                                        value={formData.dataInicio}
                                                        onChange={handleInputChange}
                                                        className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3"
                                                        required
                                                    />
                                                </div>
                                                <div>
                                                    <label htmlFor="horaInicio" className="block text-sm font-medium text-gray-700">Hora Início</label>
                                                    <input
                                                        type="time"
                                                        name="horaInicio"
                                                        id="horaInicio"
                                                        value={formData.horaInicio}
                                                        onChange={handleInputChange}
                                                        className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3"
                                                        required
                                                    />
                                                </div>

                                                <h4 className="text-lg font-bold mt-4">Turistas</h4>
                                                {[...Array(item.quantity)].map((_, index) => (
                                                    <div key={index} className="mb-4">
                                                        <h5>Turista {index + 1}</h5>
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-700">Nome</label>
                                                            <input
                                                                type="text"
                                                                value={formData.participantes[index]?.dados?.nome || ''}
                                                                onChange={(e) => handleParticipantChange(index, 'nome', e.target.value)}
                                                                className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3"
                                                                required
                                                            />
                                                        </div>
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-700">CPF</label>
                                                            <input
                                                                type="text"
                                                                value={formData.participantes[index]?.dados?.cpf || ''}
                                                                onChange={(e) => handleParticipantChange(index, 'cpf', e.target.value)}
                                                                className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3"
                                                                required
                                                            />
                                                        </div>
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-700">Data de Nascimento</label>
                                                            <input
                                                                type="date"
                                                                value={formData.participantes[index]?.dados?.dataNascimento || ''}
                                                                onChange={(e) => handleParticipantChange(index, 'dataNascimento', e.target.value)}
                                                                className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3"
                                                                required
                                                            />
                                                        </div>
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-700">E-mail</label>
                                                            <input
                                                                type="email"
                                                                value={formData.participantes[index]?.dados?.email || ''}
                                                                onChange={(e) => handleParticipantChange(index, 'email', e.target.value)}
                                                                className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3"
                                                                required
                                                            />
                                                        </div>
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-700">Telefone</label>
                                                            <input
                                                                type="text"
                                                                value={formData.participantes[index]?.dados?.telefone || ''}
                                                                onChange={(e) => handleParticipantChange(index, 'telefone', e.target.value)}
                                                                className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3"
                                                                required
                                                            />
                                                        </div>
                                                    </div>
                                                ))}

                                                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md mt-4">Salvar Turistas</button>
                                            </form>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </ul>
                    )}
                </div>
            </section>
            <Modal
                isOpen={modalIsOpen}
                onRequestClose={closeModal}
                style={{
                    content: {
                        maxWidth: '600px',
                        maxHeight: '80%',
                        margin: 'auto',
                    },
                }}
            >
                <div className="flex justify-between mb-[20px]">
                    <div className="lg:flex justify-between items-center gap-5">
                        <img src="/pagseguro-logo.png" alt="Logo" className={`w-40`} />
                        <h2 className="lg:text-2xl text-lg font-bold text-bfcblue">Compra 100% Segura</h2>
                    </div>
                </div>
                <div className="flex justify-center text-center">
                    {paymentData.type == '1' && pixData && (
                        <div className="mt-8">
                            <h2 className="lg:text-xl text-lg font-bold text-bfcblue">{successMessage}</h2>
                            <h3 className="text-sm py-2 font-medium text-gray-900">Escaneie o QR Code Pix em seu aplicativo</h3>
                            <img src={`${pixData.qrcode}`} alt="QR Code Pix" />
                            <p className="text-sm py-2 font-medium text-gray-900">ou copie o código abaixo e cole em seu aplicativo</p>
                            <textarea
                                className="mt-2 p-2 w-full border border-gray-300 rounded-md"
                                readOnly
                                value={pixData.qrcode_text}
                            />
                            <button
                                onClick={handleCopyToClipboard}
                                className="px-4 py-2 bg-bfcblue text-white rounded-md w-full hover:bg-blue-600 transition"
                            >
                                {copied ? 'Código Copiado!' : 'Copiar Código PIX'}
                            </button>
                        </div>
                    )}

                    {paymentData.type == '2' && pixData && (
                        <div className="mt-8">
                            <h3 className="text-lg font-medium text-gray-900">Pague o Boleto</h3>
                            <p className="mt-2">Baixe o boleto abaixo:</p>
                            <a
                                href={`${pixData.boleto_png}`}
                                target="_blank"
                                download
                                className="flex items-center justify-center mt-2 px-4 py-2 bg-bfcblue text-white rounded-md w-full hover:bg-blue-600 transition"
                            >
                                <FaDownload className="mr-2" />
                                Baixar Boleto
                            </a>
                            <p className="mt-4">Ou Copie o código abaixo para pagamento:</p>
                            <textarea
                                className="mt-2 p-2 w-full border border-gray-300 rounded-md"
                                readOnly
                                value={pixData.barcode}
                            />
                            <button
                                onClick={handleCopyToClipboard}
                                className="px-4 py-2 bg-bfcblue text-white rounded-md w-full hover:bg-blue-600 transition"
                            >
                                {copied ? 'Código Copiado!' : 'Copiar código do boleto'}
                            </button>
                        </div>
                    )}

                    {paymentData.type == '3' && pixData && (
                        <div className="mt-8">
                            <h3 className="text-lg font-medium text-gray-900">Obrigado! Seu pedido foi concluído</h3>
                            <button className="mt-10 px-4 py-2 bg-bfcblue text-white rounded-md w-full hover:bg-blue-600 transition" >
                                Voltar para Home
                            </button>
                        </div>
                    )}
                </div>
            </Modal>
        </>
    );
}