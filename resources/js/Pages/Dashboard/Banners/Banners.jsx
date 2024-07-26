import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Modal from 'react-modal';
import Swal from 'sweetalert2';
import { FaRegTimesCircle, FaRegTrashAlt, FaEdit, FaDownload } from 'react-icons/fa';

const BannerList = () => {
    const [banners, setBanners] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [selectedBanner, setSelectedBanner] = useState(null);

    useEffect(() => {
        const fetchBanners = async () => {
            try {
                const response = await axios.get('/api/banners');
                setBanners(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Erro ao buscar banners:', error);
                setLoading(false);
            }
        };

        fetchBanners();
    }, []);

    const openModal = (banner) => {
        setSelectedBanner(banner);
        setModalIsOpen(true);
    };

    const closeModal = () => {
        setModalIsOpen(false);
        setSelectedBanner(null);
    };

    const deleteBanner = async (bannerId) => {
        try {
            await axios.delete(`/api/banners/${bannerId}`);
            Swal.fire({
                icon: "success",
                title: "Sucesso!",
                text: "Banner deletado com sucesso.",
            });

            setBanners(banners.filter(banner => banner.id !== bannerId));
            window.location.href = `/dashboard/banners`;
        } catch (error) {
            console.error('Erro ao deletar banner:', error);
            Swal.fire({
                icon: "error",
                title: "Erro!",
                text: "Houve um problema ao deletar o banner.",
            });
        }
    };

    if (loading) {
        return <div>Carregando...</div>;
    }

    return (
        <>
            {banners.length === 0 ? (
                <div className="text-gray-500 text-lg">Nenhum cadastro encontrado</div>
            ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 lg:grid-cols-3 md:grid-cols-2 gap-6">
                    {banners.map((banner) => (
                        <div key={banner.id} className="bg-white shadow-sm rounded-lg p-4">
                            <img src={`/storage/${banner.img}`} className="w-full w-full rounded-md mb-4" />
                            <div className="flex justify-between items-center">
                                <h2 className="text-lg font-semibold mb-2">{banner.name}</h2>
                                <button
                                    className="font-semibold p-2 bg-[#b6d049] rounded-full text-[13px] box-border px-[20px]"
                                    onClick={() => openModal(banner)}
                                >
                                    Visualizar
                                </button>
                            </div>
                            <p className='text-[13px] font-semibold mt-[10px]'>Última edição em {new Date(banner.updated_at).toLocaleDateString()}</p>
                            <p className='text-[#656565] text-[13px] font-semibold'>Criado em {new Date(banner.created_at).toLocaleDateString()}</p>
                        </div>
                    ))}
                </div>
            )}

            {selectedBanner && (
                <Modal
                    isOpen={modalIsOpen}
                    onRequestClose={closeModal}
                    contentLabel="Detalhes do Banner"
                    className="flex justify-center items-center absolute top-0 left-0 w-[100vw] h-[100vh]"
                    overlayClassName="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center"
                >
                    <article className='flex md:flex-row md:overflow-auto flex-col overflow-y-scroll gap-[20px] sm:gap-[40px] relative lg:w-[800px] h-[400px] bg-white rounded-[20px] p-[40px] w-[90%]'>
                        <button
                            onClick={closeModal}
                            className='flex justify-center items-center bg-[#FF5F4D] w-[40px] h-[40px] absolute rounded-full right-[10px] top-[10px]'
                        >
                            <FaRegTimesCircle color="#fff" size={24} />
                        </button>
                        {/* Image Area */}
                        <div className='w-[100%] md:w-[70%] h-[300px]'>
                            <img
                                className='rounded-[20px]'
                                src={`/storage/${selectedBanner.img}`}
                                alt={`Imagem do banner ${selectedBanner.name}`}
                            />
                        </div>
                        {/* Information Area */}
                        <div className='w-[100%] md:w-[50%]'>
                            <h1 className='font-versus-medium text-[32px] text-acaipurple'>{selectedBanner.name}</h1>
                            <div className='flex gap-[10px] text-[#fff] text-[14px] mt-[10px]'>
                                {/* type */}
                                {/* <span className='font-criteria flex items-center gap-[10px] bg-[#602380] box-border py-[12px] px-[20px] rounded-[20px]'>
                                    <FaRegTimesCircle />
                                    {selectedBanner.type}
                                </span> */}
                                {/* button download */}
                                <a href={`/storage/${selectedBanner.img}`} download className='flex justify-between items-center w-[100%] font-criteria bg-[#B7D04A] py-[12px] px-[20px] rounded-[20px]'>
                                    Baixar
                                    <FaDownload />
                                </a>
                            </div>
                            <div className='flex justify-between mt-[10px]'>
                                {/* date */}
                                <span className='p-2 bg-purple-100 rounded-full text-[13px] box-border px-[20px]'>
                                    {new Date(selectedBanner.updated_at).toLocaleDateString()}
                                </span>
                                {/* size */}
                                {/* <span className='p-2 bg-purple-100 rounded-full text-[13px] box-border px-[20px]'>
                                    {selectedBanner.size} MB
                                </span> */}
                            </div>
                            {/* Actions */}
                            <div className='flex gap-[10px] mt-[20px]'>
                                {/* Edit */}
                                <button className='flex justify-center items-center w-[40px] h-[40px] bg-[#00ca4e] rounded-full'>
                                    <FaEdit color="#fff" size={18} />
                                </button>
                                {/* Delete */}
                                <button
                                    className='flex justify-center items-center w-[40px] h-[40px] bg-[#ff5f4d] rounded-full'
                                    onClick={() => deleteBanner(selectedBanner.id)}
                                >
                                    <FaRegTrashAlt color="#fff" size={18} />
                                </button>
                            </div>
                            {/* <h2 className='mt-[20px] font-semibold text-[18px]'>Descrição</h2>
                            <p className='mt-[10px] text-[#696969]'>{selectedBanner.description}</p> */}
                        </div>
                    </article>
                </Modal>
            )}
        </>
    );
};

export default BannerList;
