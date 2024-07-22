import React, { useState, useEffect } from 'react';
import axios from 'axios';

const PaymentPage = () => {
    const [data, setData] = useState({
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
    const [response, setResponse] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.includes('address.')) {
            const addressField = name.split('.')[1];
            setData(prevData => ({
                ...prevData,
                address: {
                    ...prevData.address,
                    [addressField]: value
                }
            }));
        } else {
            setData(prevData => ({
                ...prevData,
                [name]: value
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
    };

    useEffect(() => {
        if (isSubmitting) {
            axios.post('/bookings/pagar', data)
                .then(response => {
                    setResponse(response.data);
                    setErrors({});
                    setSuccessMessage('Pagamento realizado com sucesso!');
                    setErrorMessage('');
                })
                .catch(error => {
                    if (error.response && error.response.data.errors) {
                        setErrors(error.response.data.errors);
                    }
                    setErrorMessage('Erro ao processar pagamento.');
                })
                .finally(() => {
                    setIsSubmitting(false);
                });
        }
    }, [isSubmitting, data]);

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Pagamento</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Campo Forma de Pagamento */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Forma de Pagamento</label>
                    <select
                        name="type"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        value={data.type}
                        onChange={handleChange}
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
                        value={data.name}
                        onChange={handleChange}
                    />
                    {errors.name && <div className="text-red-600">{errors.name}</div>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <input
                        type="email"
                        name="email"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        value={data.email}
                        onChange={handleChange}
                    />
                    {errors.email && <div className="text-red-600">{errors.email}</div>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">CPF/CNPJ</label>
                    <input
                        type="text"
                        name="cpf_cnpj"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        value={data.cpf_cnpj}
                        onChange={handleChange}
                    />
                    {errors.cpf_cnpj && <div className="text-red-600">{errors.cpf_cnpj}</div>}
                </div>

                {/* Campos de Endereço */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Endereço</label>
                    <input
                        type="text"
                        name="address.street"
                        placeholder="Rua"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        value={data.address.street}
                        onChange={handleChange}
                    />
                    {errors['address.street'] && <div className="text-red-600">{errors['address.street']}</div>}
                </div>

                {/* Campos de Endereço Continuados */}
                <div>
                    <input
                        type="text"
                        name="address.bairro"
                        placeholder="Bairro"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        value={data.address.bairro}
                        onChange={handleChange}
                    />
                    {errors['address.bairro'] && <div className="text-red-600">{errors['address.bairro']}</div>}
                </div>

                <div>
                    <input
                        type="text"
                        name="address.complement"
                        placeholder="Complemento"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        value={data.address.complement}
                        onChange={handleChange}
                    />
                    {errors['address.complement'] && <div className="text-red-600">{errors['address.complement']}</div>}
                </div>

                <div>
                    <input
                        type="text"
                        name="address.number"
                        placeholder="Número"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        value={data.address.number}
                        onChange={handleChange}
                    />
                    {errors['address.number'] && <div className="text-red-600">{errors['address.number']}</div>}
                </div>

                <div>
                    <input
                        type="text"
                        name="address.city"
                        placeholder="Cidade"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        value={data.address.city}
                        onChange={handleChange}
                    />
                    {errors['address.city'] && <div className="text-red-600">{errors['address.city']}</div>}
                </div>

                <div>
                    <input
                        type="text"
                        name="address.state"
                        placeholder="Estado"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        value={data.address.state}
                        onChange={handleChange}
                    />
                    {errors['address.state'] && <div className="text-red-600">{errors['address.state']}</div>}
                </div>

                <div>
                    <input
                        type="text"
                        name="address.cep"
                        placeholder="CEP"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        value={data.address.cep}
                        onChange={handleChange}
                    />
                    {errors['address.cep'] && <div className="text-red-600">{errors['address.cep']}</div>}
                </div>

                {/* Campos Específicos para Cartão de Crédito */}
                {data.type === '3' && (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Número do Cartão</label>
                            <input
                                type="text"
                                name="number"
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                value={data.number}
                                onChange={handleChange}
                            />
                            {errors.number && <div className="text-red-600">{errors.number}</div>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Mês de Expiração</label>
                            <input
                                type="text"
                                name="exp_month"
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                value={data.exp_month}
                                onChange={handleChange}
                            />
                            {errors.exp_month && <div className="text-red-600">{errors.exp_month}</div>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Ano de Expiração</label>
                            <input
                                type="text"
                                name="exp_year"
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                value={data.exp_year}
                                onChange={handleChange}
                            />
                            {errors.exp_year && <div className="text-red-600">{errors.exp_year}</div>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Código de Segurança</label>
                            <input
                                type="text"
                                name="security_code"
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                value={data.security_code}
                                onChange={handleChange}
                            />
                            {errors.security_code && <div className="text-red-600">{errors.security_code}</div>}
                        </div>
                    </>
                )}

                <div>
                    <button
                        type="submit"
                        className="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Pagar
                    </button>
                </div>
            </form>

            {/* Mensagem de Sucesso ou Erro */}
            {successMessage && (
                <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
                    <h2 className="text-lg font-semibold">Sucesso</h2>
                    <p>{successMessage}</p>
                </div>
            )}

            {errorMessage && (
                <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
                    <h2 className="text-lg font-semibold">Erro</h2>
                    <p>{errorMessage}</p>
                </div>
            )}
        </div>
    );
};

export default PaymentPage;
