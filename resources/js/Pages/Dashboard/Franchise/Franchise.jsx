import React, { useEffect, useState } from 'react';
import Modal from 'react-modal';
import axios from 'axios';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('/api/franchise');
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

    const deleteFranchise = async (franchiseId) => {
        try {
            await axios.delete(`/api/franchise/${franchiseId}`);
            Swal.fire({
                icon: "success",
                title: "Sucesso!",
                text: "Franquia deletada com sucesso.",
            });

            setFranchise(franchise.filter(franchise => franchise.id !== franchiseId));
            window.location.href = `/dashboard/franchise`;
        } catch (error) {
            console.error('Erro ao deletar franquia:', error);
            Swal.fire({
                icon: "error",
                title: "Erro!",
                text: "Houve um problema ao deletar a franquia.",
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
                    contentLabel="Detalhes do Banner"
                    className="flex justify-center items-center absolute top-0 left-0 w-[100vw] h-[100vh]"
                    overlayClassName="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center"
                >
                    <article className='flex md:flex-row md:overflow-auto flex-col overflow-y-scroll gap-[20px] sm:gap-[40px] relative lg:w-[800px] h-[500px] bg-white rounded-[20px] p-[40px] w-[90%]'>
                        <button
                            onClick={closeModal}
                            className=' flex justify-center items-center bg-[#FF5F4D] w-[40px] h-[40px] absolute rounded-full right-[10px] top-[10px]'>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_108_14005)"><path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><path d="M14 10L10 14M10 10L14 14L10 10Z" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></g><defs><clipPath id="clip0_108_14005"><rect width="24" height="24" fill="white" /></clipPath></defs></svg>
                        </button>
                        {/* Image Area */}
                        <div className='w-[100%] md:w-[50%] h-[300px]'>
                            <img
                                className='object-cover w-[100%] h-[100%] rounded-[20px]'
                                src={`/storage/${selectedProduct.img}`}
                                alt={`Imagem do banner ${selectedProduct.name}`}
                            />
                        </div>
                        {/* Information Area */}
                        <div className='w-[100%] md:w-[50%]'>
                            <h1 className='font-versus-medium text-[32px] text-acaipurple'>{selectedProduct.name}</h1>
                            <div className='flex gap-[10px] text-[#fff] text-[14px] mt-[10px]'>
                                {/* type */}
                                <span className='font-criteria flex items-center gap-[10px] bg-[#602380] box-border py-[12px] px-[20px] rounded-[20px]'>
                                    <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 3.5C0 2.39688 0.896875 1.5 2 1.5H14C15.1031 1.5 16 2.39688 16 3.5V13.5C16 14.6031 15.1031 15.5 14 15.5H2C0.896875 15.5 0 14.6031 0 13.5V3.5ZM10.1187 6.82812C9.97812 6.62187 9.74687 6.5 9.5 6.5C9.25313 6.5 9.01875 6.62187 8.88125 6.82812L6.1625 10.8156L5.33437 9.78125C5.19062 9.60312 4.975 9.5 4.75 9.5C4.525 9.5 4.30625 9.60312 4.16563 9.78125L2.16563 12.2812C1.98438 12.5063 1.95 12.8156 2.075 13.075C2.2 13.3344 2.4625 13.5 2.75 13.5H5.75H6.75H13.25C13.5281 13.5 13.7844 13.3469 13.9125 13.1C14.0406 12.8531 14.025 12.5562 13.8687 12.3281L10.1187 6.82812ZM3.5 6.5C3.89782 6.5 4.27936 6.34196 4.56066 6.06066C4.84196 5.77936 5 5.39782 5 5C5 4.60218 4.84196 4.22064 4.56066 3.93934C4.27936 3.65804 3.89782 3.5 3.5 3.5C3.10218 3.5 2.72064 3.65804 2.43934 3.93934C2.15804 4.22064 2 4.60218 2 5C2 5.39782 2.15804 5.77936 2.43934 6.06066C2.72064 6.34196 3.10218 6.5 3.5 6.5Z" fill="#fff" /></svg>
                                    {selectedProduct.type}
                                </span>
                                {/* button download */}
                                <a href={`/storage/${selectedProduct.img}`} download className='flex justify-between items-center w-[100%] font-criteria bg-[#B7D04A] py-[12px] px-[20px] rounded-[20px]'>
                                    Baixar
                                    <svg width="10" height="13" viewBox="0 0 10 13" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_214_31)"><path d="M4.41146 11.9488C4.73698 12.2662 5.26562 12.2662 5.59115 11.9488L9.75781 7.88633C10.0833 7.56895 10.0833 7.05352 9.75781 6.73613C9.43229 6.41875 8.90365 6.41875 8.57812 6.73613L5.83333 9.41484V1.625C5.83333 1.17559 5.46094 0.8125 5 0.8125C4.53906 0.8125 4.16667 1.17559 4.16667 1.625V9.41231L1.42187 6.73867C1.09635 6.42129 0.567708 6.42129 0.242187 6.73867C-0.0833333 7.05606 -0.0833333 7.57149 0.242187 7.88887L4.40885 11.9514L4.41146 11.9488Z" fill="white" /></g><defs><clipPath id="clip0_214_31"><rect width="10" height="13" fill="white" /></clipPath></defs></svg>
                                </a>
                            </div>
                            <div className='flex justify-between mt-[10px]'>
                                {/* date */}
                                <span className='p-2 bg-purple-100 rounded-full text-[13px] box-border px-[20px]'>
                                    {new Date(selectedProduct.updated_at).toLocaleDateString()}
                                </span>
                                {/* size */}
                                <span className='p-2 bg-purple-100 rounded-full text-[13px] box-border px-[20px]'>
                                    {selectedProduct.size} MB
                                </span>
                            </div>
                            {/* Actions */}
                            <div className='flex gap-[10px] mt-[20px]'>
                                {/* Edit */}
                                <button className='flex justify-center items-center w-[40px] h-[40px] bg-[#ff5f4d] rounded-full'>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_108_12964)"><path d="M4 7H20" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><path d="M5 7L6 19C6 19.5304 6.21071 20.0391 6.58579 20.4142C6.96086 20.7893 7.46957 21 8 21H16C16.5304 21 17.0391 20.7893 17.4142 20.4142C17.7893 20.0391 18 19.5304 18 19L19 7" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><path d="M9 7V4C9 3.73478 9.10536 3.48043 9.29289 3.29289C9.48043 3.10536 9.73478 3 10 3H14C14.2652 3 14.5196 3.10536 14.7071 3.29289C14.8946 3.48043 15 3.73478 15 4V7" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><path d="M14 12L10 16M10 12L14 16L10 12Z" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></g><defs><clipPath id="clip0_108_12964"><rect width="24" height="24" fill="white" /></clipPath></defs></svg>
                                </button>
                                {/* Delete */}
                                {/* <button className='flex justify-center items-center w-[40px] h-[40px] bg-[#00ca4e] rounded-full'>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_108_13926)"><path d="M11 7L17 13" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /><path d="M4 16L15.7 4.30002C15.8869 4.11679 16.1382 4.01416 16.4 4.01416C16.6618 4.01416 16.9131 4.11679 17.1 4.30002L19.7 6.90002C19.8832 7.08695 19.9859 7.33826 19.9859 7.60002C19.9859 7.86177 19.8832 8.11309 19.7 8.30002L8 20H4V16Z" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></g><defs><clipPath id="clip0_108_13926"><rect width="24" height="24" fill="white" /></clipPath></defs></svg>
                                </button> */}
                                <button
                                    className='flex justify-center items-center w-[40px] h-[40px] bg-[#ff5f4d] rounded-full'
                                    onClick={() => deleteFranchise(selectedfranchise.id)}
                                >
                                    <FaRegTrashAlt color="#fff" size={18} />
                                </button>
                            </div>
                            <h2 className='mt-[20px] font-semibold text-[18px]'>Descrição</h2>
                            <p className='mt-[10px] text-[#696969]'>{selectedProduct.description}</p>
                        </div>
                    </article>
                </Modal>
            )}
        </>
    );
};

export default ProductList;
