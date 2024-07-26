import React, { useEffect, useState } from 'react';
import Modal from 'react-modal';
import axios from 'axios';
import Swal from 'sweetalert2';
import { FaRegTimesCircle, FaRegTrashAlt, FaEdit, FaDownload } from 'react-icons/fa';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('/api/users');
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
            await axios.delete(`/api/users/${productId}`);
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
                            <p className='text-[13px] font-semibold mt-[10px]'>Última edição em {new Date(product.created_at).toLocaleDateString()}</p>
                            <p className='text-[#656565] text-[13px] font-semibold '>Criado em {new Date(product.updated_at).toLocaleDateString()}</p>
                        </div>
                    ))}
                </div>
            )}

            {selectedProduct && (
                <Modal
                    isOpen={modalIsOpen}
                    onRequestClose={closeModal}
                    contentLabel="Detalhes do Produto"
                    className="flex justify-center items-center absolute top-0 left-0 w-[100vw] h-[100vh]"
                    overlayClassName="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center"
                >
                    <article className='flex md:flex-row md:overflow-auto flex-col overflow-y-scroll gap-[20px] sm:gap-[40px] relative lg:w-[800px] h-[500px] bg-white rounded-[20px] p-[40px] w-[90%]'>
                        <button
                            onClick={closeModal}
                            className=' flex justify-center items-center bg-[#FF5F4D] w-[40px] h-[40px] absolute rounded-full right-[10px] top-[10px]'>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_108_14005)"><path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M14 10L10 14M10 10L14 14L10 10Z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></g><defs><clipPath id="clip0_108_14005"><rect width="24" height="24" fill="white" /></clipPath></defs></svg>
                        </button>
                        {/* Área da Imagem */}
                        <div className='w-[100%] md:w-[50%] h-[300px]'>
                            <img
                                className='object-cover w-[100%] h-[100%] rounded-[20px]'
                                src={`/storage/${selectedProduct.img}`}
                                alt={`Imagem do produto ${selectedProduct.name}`}
                            />
                        </div>
                        {/* Área de Informações */}
                        <div className='w-[100%] md:w-[50%]'>
                            <h1 className='font-versus-medium text-[32px] text-acaipurple'>{selectedProduct.name}</h1>
                            <div className='flex gap-[10px] text-[#fff] text-[14px] mt-[10px]'>
                                {/* Tipo */}
                                <span className='font-criteria flex items-center gap-[10px] bg-[#602380] box-border py-[12px] px-[20px] rounded-[20px]'>
                                    <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 3.5C0 2.39688 0.896875 1.5 2 1.5H14C15.1031 1.5 16 2.39688 16 3.5V13.5C16 14.6031 15.1031 15.5 14 15.5H2C0.896875 15.5 0 14.6031 0 13.5V3.5ZM10.1187 6.82812C9.97812 6.62187 9.74687 6.5 9.5 6.5C9.25313 6.5 9.01875 6.62187 8.88125 6.82812L6.1625 10.8156L5.33437 9.78125C5.19062 9.60312 4.975 9.5 4.75 9.5C4.525 9.5 4.30625 9.60312 4.16563 9.78125L2.16563 12.2812C1.98438 12.5063 1.95 12.8156 2.075 13.075C2.2 13.3344 2.4625 13.5 2.75 13.5H5.75H6.75H13.25C13.5281 13.5 13.7844 13.3469 13.9125 13.1C14.0406 12.8531 14.025 12.5562 13.8687 12.3281L10.1187 6.82812ZM3.5 6.5C3.89782 6.5 4.27936 6.34196 4.56066 6.06066C4.84196 5.77936 5 5.39782 5 5C5 4.60218 4.84196 4.22064 4.56066 3.93934C4.27936 3.65804 3.89782 3.5 3.5 3.5C3.10218 3.5 2.72064 3.65804 2.43934 3.93934C2.15804 4.22064 2 4.60218 2 5C2 5.39782 2.15804 5.77936 2.43934 6.06066C2.72064 6.34196 3.10218 6.5 3.5 6.5Z" fill="#fff" /></svg>
                                    {selectedProduct.type}
                                </span>
                                {/* Botão de Download */}
                                <button className='flex items-center gap-[10px] bg-[#b6d049] box-border py-[12px] px-[20px] rounded-[20px]'>
                                    <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 3.5C0 2.39688 0.896875 1.5 2 1.5H14C15.1031 1.5 16 2.39688 16 3.5V13.5C16 14.6031 15.1031 15.5 14 15.5H2C0.896875 15.5 0 14.6031 0 13.5V3.5ZM10.1187 6.82812C9.97812 6.62187 9.74687 6.5 9.5 6.5C9.25313 6.5 9.01875 6.62187 8.88125 6.82812L6.1625 10.8156L5.33437 9.78125C5.19062 9.60312 4.975 9.5 4.75 9.5C4.525 9.5 4.30625 9.60312 4.16563 9.78125L2.16563 12.2812C1.98438 12.5063 1.95 12.8156 2.075 13.075C2.2 13.3344 2.4625 13.5 2.75 13.5H5.75H6.75H13.25C13.5281 13.5 13.7844 13.3469 13.9125 13.1C14.0406 12.8531 14.025 12.5562 13.8687 12.3281L10.1187 6.82812ZM3.5 6.5C3.89782 6.5 4.27936 6.34196 4.56066 6.06066C4.84196 5.77936 5 5.39782 5 5C5 4.60218 4.84196 4.22064 4.56066 3.93934C4.27936 3.65804 3.89782 3.5 3.5 3.5C3.10218 3.5 2.72064 3.65804 2.43934 3.93934C2.15804 4.22064 2 4.60218 2 5C2 5.39782 2.15804 5.77936 2.43934 6.06066C2.72064 6.34196 3.10218 6.5 3.5 6.5Z" fill="#fff" /></svg>
                                    Download
                                </button>
                            </div>
                            <div className='text-[#656565] text-[13px] font-semibold mt-[10px]'>Última edição em {new Date(selectedProduct.created_at).toLocaleDateString()}</div>
                            <div className='text-[#656565] text-[13px] font-semibold mt-[10px]'>Criado em {new Date(selectedProduct.updated_at).toLocaleDateString()}</div>
                            <button
                                className='flex justify-center items-center w-[40px] h-[40px] bg-[#ff5f4d] rounded-full'
                                onClick={() => deleteProduct(selectedProduct.id)}
                            >
                                <FaRegTrashAlt color="#fff" size={18} />
                            </button>
                        </div>
                    </article>
                </Modal>
            )}
        </>
    );
};

export default ProductList;
