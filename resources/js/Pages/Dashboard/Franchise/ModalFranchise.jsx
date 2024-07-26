import React, { useState } from 'react';
import Modal from 'react-modal';
import axios from 'axios';
import Swal from "sweetalert2";

const ModalProduct = () => {
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [type, setType] = useState('');
    const [zip, setZip] = useState('');
    const [neighbourhood, setNeighbourhood] = useState('');
    const [complement, setComplement] = useState('');
    const [number, setNumber] = useState('');
    const [address, setAddress] = useState('');
    const [img, setImg] = useState(null);
    const [images, setImages] = useState([]);
    const [errors, setErrors] = useState({});

    const openModal = () => {
        setModalIsOpen(true);
    };

    const closeModal = () => {
        setModalIsOpen(false);
        setErrors({});
    };

    const handleImageChange = (e) => {
        setImg(e.target.files[0]);
    };

    const handleImagesChange = (e) => {
        setImages(Array.from(e.target.files));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('name', name);
        formData.append('description', description);
        formData.append('type', type);
        formData.append('zip', zip);
        formData.append('address', address); number
        formData.append('neighbourhood', neighbourhood);
        formData.append('complement', complement);
        formData.append('number', number);
        formData.append('img', img);
        images.forEach((image, index) => {
            formData.append(`images[${index}]`, image);
        });

        try {
            const response = await axios.post('/api/franchise/save', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            Swal.fire({
                icon: "success",
                title: "Sucesso!",
                text: "Franquia cadastrada com sucesso.",
            });

            window.location.href = `/dashboard/franquias`;

        } catch (error) {
            if (error.response && error.response.status === 422) {
                setErrors(error.response.data.errors);
            }
        }
    };

    return (
        <div>
            <button
                type="button"
                className="flex box-border gap-[8px] rounded-full bg-[#7f5ce6] px-[16px] py-[10px] text-[16px] font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                onClick={openModal}
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_108_14018)">
                        <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M9 12H15" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M12 9V15" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                    </g>
                    <defs>
                        <clipPath id="clip0_108_14018">
                            <rect width="24" height="24" fill="white" />
                        </clipPath>
                    </defs>
                </svg>
                Adicionar Franquia
            </button>
            <Modal
                isOpen={modalIsOpen}
                onRequestClose={closeModal}
                contentLabel="Adicionar Franquia"
                className="bg-white rounded-[20px] shadow-lg p-6 max-w-2xl mx-auto mt-10"
                overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center"
            >
                <h2 className="flex gap-[4px] align-middle text-2xl mb-4 font-versus-medium text-[#7F5CE6]">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_108_14018)">
                            <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M9 12H15" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M12 9V15" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        </g>
                        <defs>
                            <clipPath id="clip0_108_14018">
                                <rect width="24" height="24" fill="white" />
                            </clipPath>
                        </defs>
                    </svg>
                    Adicionar Franquia
                </h2>
                <button
                    onClick={closeModal}
                    className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
                >
                    Fechar
                </button>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="font-criteria block text-sm font-medium text-gray-700">Nome</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        />
                        {errors.name && <span className="text-red-500 text-sm">{errors.name[0]}</span>}
                    </div>
                    <div>
                        <label className="font-criteria block text-sm font-medium text-gray-700">Descrição</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        />
                        {errors.description && <span className="text-red-500 text-sm">{errors.description[0]}</span>}
                    </div>
                    <div>
                        <label className="font-criteria block text-sm font-medium text-gray-700">Tipo</label>
                        <input
                            type="text"
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        />
                        {errors.type && <span className="text-red-500 text-sm">{errors.type[0]}</span>}
                    </div>
                    <div>
                        <label className="font-criteria block text-sm font-medium text-gray-700">CEP</label>
                        <input
                            type="text"
                            value={zip}
                            onChange={(e) => setZip(e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        />
                        {errors.zip && <span className="text-red-500 text-sm">{errors.zip[0]}</span>}
                    </div>
                    <div>
                        <label className="font-criteria block text-sm font-medium text-gray-700">Endereço</label>
                        <input
                            type="text"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        />
                        {errors.address && <span className="text-red-500 text-sm">{errors.address[0]}</span>}
                    </div>
                    <div>
                        <label className="font-criteria block text-sm font-medium text-gray-700">Bairro</label>
                        <input
                            type="text"
                            value={neighbourhood}
                            onChange={(e) => setNeighbourhood(e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        />
                        {errors.neighbourhood && <span className="text-red-500 text-sm">{errors.neighbourhood[0]}</span>}
                    </div>
                    <div>
                        <label className="font-criteria block text-sm font-medium text-gray-700">Complemento</label>
                        <input
                            type="text"
                            value={complement}
                            onChange={(e) => setComplement(e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        />
                        {errors.complement && <span className="text-red-500 text-sm">{errors.complement[0]}</span>}
                    </div>
                    <div>
                        <label className="font-criteria block text-sm font-medium text-gray-700">Número</label>
                        <input
                            type="text"
                            value={number}
                            onChange={(e) => setNumber(e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        />
                        {errors.number && <span className="text-red-500 text-sm">{errors.number[0]}</span>}
                    </div>
                    <div>
                        <label className="font-criteria block text-sm font-medium text-gray-700">Imagem</label>
                        <input
                            type="file"
                            onChange={handleImageChange}
                            className="mt-1 block w-full text-sm text-gray-500"
                        />
                        {errors.img && <span className="text-red-500 text-sm">{errors.img[0]}</span>}
                    </div>
                    <div>
                        <label className="font-criteria block text-sm font-medium text-gray-700">Imagens Adicionais</label>
                        <input
                            type="file"
                            multiple
                            onChange={handleImagesChange}
                            className="mt-1 block w-full text-sm text-gray-500"
                        />
                        {errors.images && <span className="text-red-500 text-sm">{errors.images[0]}</span>}
                    </div>
                    <button
                        type="submit"
                        className="w-full inline-flex justify-center gap-[4px] rounded-md border border-transparent bg-[#7F5CE6] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_108_14663)">
                                <path d="M5 12L10 17L20 7" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                            </g>
                            <defs>
                                <clipPath id="clip0_108_14663">
                                    <rect width="24" height="24" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                        Salvar
                    </button>
                </form>
            </Modal>
        </div>
    );
};

export default ModalProduct;
