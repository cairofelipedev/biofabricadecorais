import React, { useEffect, useState } from 'react';
import Modal from 'react-modal';
import axios from 'axios';
import { FaRegTrashAlt, FaEdit } from 'react-icons/fa';
import Swal from "sweetalert2";

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('/api/products');
                setProducts(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Erro ao buscar produtos:', error);
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const openModal = (product) => {
        setSelectedProduct(product);
        setModalIsOpen(true);
    };

    const closeModal = () => {
        setModalIsOpen(false);
        setSelectedProduct(null);
    };

    const deleteProduct = async (productId) => {
        try {
            await axios.delete(`/api/products/${productId}`);
            Swal.fire({
                icon: "success",
                title: "Sucesso!",
                text: "Produto deletado com sucesso.",
            });

            setProducts(products.filter(product => product.id !== productId));
            closeModal(); // Fechar o modal após deletar
        } catch (error) {
            console.error('Erro ao deletar produto:', error);
            Swal.fire({
                icon: "error",
                title: "Erro!",
                text: "Houve um problema ao deletar o produto.",
            });
        }
    };

    if (loading) {
        return <div>Carregando...</div>;
    }

    return (
        <>
            {products.length === 0 ? (
                <div className="text-gray-500 text-lg">Nenhum cadastro encontrado</div>
            ) : (
                <div className="grid grid-cols-1 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 gap-6">
                    {products.map((product) => (
                        <div key={product.id} className="bg-white shadow-sm rounded-lg p-4">
                            <img src={`/storage/${product.img}`} alt={product.name} className="w-full h-72 object-cover rounded-md mb-4" />
                            <h2 className="text-lg font-semibold mb-2">{product.name}</h2>
                            <p className="text-gray-700 mb-4">{product.description}</p>
                            <div className="flex justify-between items-center">
                                <span className="p-2 bg-purple-100 rounded-full text-[13px] box-border px-[20px]">{product.type}</span>
                                <button
                                    className="font-semibold p-2 bg-[#b6d049] rounded-full text-[13px] box-border px-[20px]"
                                    onClick={() => openModal(product)}
                                >
                                    Visualizar
                                </button>
                            </div>
                            <p className='text-[13px] font-semibold mt-[10px]'>Última edição em {new Date(product.updated_at).toLocaleDateString()}</p>
                            <p className='text-[#656565] text-[13px] font-semibold '>Criado em {new Date(product.created_at).toLocaleDateString()}</p>
                        </div>
                    ))}
                </div>
            )}

            {selectedProduct && (
                <Modal
                    isOpen={modalIsOpen}
                    onRequestClose={closeModal}
                    contentLabel="Detalhes do Produto"
                    className="flex justify-center items-center absolute top-0 left-0 w-screen h-screen"
                    overlayClassName="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center"
                >
                    <article className='flex md:flex-row md:overflow-auto flex-col overflow-y-scroll gap-20 sm:gap-40 relative lg:w-4/5 h-5/6 bg-white rounded-2xl p-10 mx-4'>
                        <button
                            onClick={closeModal}
                            className='flex justify-center items-center bg-[#FF5F4D] w-12 h-12 absolute rounded-full right-4 top-4'>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        {/* Image Area */}
                        <div className='w-full md:w-1/2 h-72'>
                            <img
                                className='object-cover w-full h-full rounded-xl'
                                src={`/storage/${selectedProduct.img}`}
                                alt={`Imagem do produto ${selectedProduct.name}`}
                            />
                        </div>
                        {/* Information Area */}
                        <div className='w-full md:w-1/2'>
                            <h1 className='font-bold text-3xl text-acaipurple mt-4 md:mt-0'>{selectedProduct.name}</h1>
                            <div className='flex gap-2 text-white text-sm mt-2'>
                                {/* type */}
                                <span className='flex items-center bg-[#602380] rounded-xl p-2'>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M0 3.5C0 2.39688 0.896875 1.5 2 1.5H14C15.1031 1.5 16 2.39688 16 3.5V13.5C16 14.6031 15.1031 15.5 14 15.5H2C0.896875 15.5 0 14.6031 0 13.5V3.5ZM10.1187 6.82812C9.97812 6.62187 9.74687 6.5 9.5 6.5C9.25313 6.5 9.01875 6.62187 8.88125 6.82812L6.1625 10.8156L5.33437 9.78125C5.19062 9.60312 4.975 9.5 4.75 9.5C4.525 9.5 4.30625 9.60312 4.16563 9.78125L2.16563 12.2812C1.98438 12.5063 1.95 12.8156 2.075 13.075C2.2 13.3344 2.4625 13.5 2.75 13.5H5.75H6.75H13.25C13.5281 13.5 13.7844 13.3469 13.9125 13.1C14.0406 12.8531 14.025 12.5562 13.8687 12.3281L10.1187 6.82812ZM3.5 6.5C3.89782 6.5 4.27936 6.34196 4.56066 6.06066C4.84196 5.77936 5 5.39782 5 5C5 4.60218 4.84196 4.22064 4.56066 3.93934C4.27936 3.65804 3.89782 3.5 3.5 3.5C3.10218 3.5 2.72064 3.65804 2.43934 3.93934C2.15804 4.22064 2 4.60218 2 5C2 5.39782 2.15804 5.77936 2.43934 6.06066C2.72064 6.34196 3.10218 6.5 3.5 6.5Z" />
                                    </svg>
                                    {selectedProduct.type}
                                </span>
                                {/* button download */}
                                <a href={`/storage/${selectedProduct.img}`} download className='flex items-center bg-[#B7D04A] rounded-xl p-2'>
                                    Baixar
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M4 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2V4zm9 2h3a1 1 0 0 1 0 2h-3V6zm-3 4a1 1 0 0 1 2 0v5a1 1 0 0 1-2 0V10zm-1 0a1 1 0 0 1 2 0v5a1 1 0 0 1-2 0V10zM7 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm2 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" clipRule="evenodd" />
                                    </svg>
                                </a>
                            </div>
                            <div className='flex justify-between mt-4'>
                                {/* date */}
                                <span className='p-2 bg-purple-100 rounded-full text-[13px] px-4'>
                                    {new Date(selectedProduct.updated_at).toLocaleDateString()}
                                </span>
                                {/* size */}
                                <span className='p-2 bg-purple-100 rounded-full text-[13px] px-4'>
                                    {selectedProduct.size} MB
                                </span>
                            </div>
                            {/* Actions */}
                            <div className='flex gap-2 mt-4'>
                                {/* Edit */}
                                <button className='flex justify-center items-center w-10 h-10 bg-[#ff5f4d] rounded-full'>
                                    <FaEdit color="#fff" size={16} />
                                </button>
                                {/* Delete */}
                                <button
                                    className='flex justify-center items-center w-10 h-10 bg-[#ff5f4d] rounded-full'
                                    onClick={() => deleteProduct(selectedProduct.id)}
                                >
                                    <FaRegTrashAlt color="#fff" size={16} />
                                </button>
                            </div>
                            <h2 className='mt-4 font-semibold text-xl'>Descrição</h2>
                            <p className='mt-2 text-gray-600'>{selectedProduct.description}</p>
                        </div>
                    </article>
                </Modal>
            )}
        </>
    );
};

export default ProductList;
