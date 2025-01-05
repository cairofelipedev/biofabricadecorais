import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

export default function ViewAtividade({ activityId, showModal, setShowModal }) {
    const [activityDetails, setActivityDetails] = useState(null);
    const [loading, setLoading] = useState(true);

    // Buscar dados da atividade para visualização
    useEffect(() => {
        if (activityId) {
            setLoading(true);
            axios
                .get(`/api/restoration-activities/${activityId}`) // Consome o endpoint GET
                .then((response) => {
                    setActivityDetails(response.data);
                })
                .catch((error) => {
                    Swal.fire({
                        icon: 'error',
                        title: 'Erro!',
                        text: 'Não foi possível carregar os detalhes da atividade.',
                    });
                    console.error('Erro ao buscar detalhes da atividade:', error);
                })
                .finally(() => {
                    setLoading(false);
                });
        }
    }, [activityId]); // Recarrega sempre que o ID mudar

    // Garantindo que o objeto activityDetails está correto
    const categoryName = activityDetails?.category?.name || 'Categoria não disponível';
    const description = activityDetails?.description || 'Sem descrição';
    const startDate = activityDetails?.start_date || 'Data inicial não disponível';
    const endDate = activityDetails?.end_date || 'Data final não disponível';
    const geolocation = activityDetails?.geolocation || 'Localização não disponível';

    // Verificando se 'images' é um array e atribuindo um array vazio caso não seja
    const images = Array.isArray(activityDetails?.images) ? activityDetails.images : [];

    return (
        <div>
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-[800px] h-[600px] overflow-auto">
                        {/* Se estiver carregando, mostra o loading spinner */}
                        {loading ? (
                           <div className="flex justify-center items-center h-full">
                                <div className="spinner-border animate-spin inline-block w-8 h-8 border-4 rounded-full border-t-transparent border-blue-500" role="status">
                                    <span className="sr-only">Carregando...</span>
                                </div>
                            </div>
                        ) : (
                            <div>
                                <h2 className="text-lg font-bold mb-4">Detalhes da Atividade</h2>
                                <div className="space-y-4">
                                    <div>
                                        <strong>Categoria:</strong> {categoryName}
                                    </div>
                                    <div>
                                        <strong>Descrição:</strong> {description}
                                    </div>
                                    <div>
                                        <strong>Data Inicial:</strong> {startDate}
                                    </div>
                                    <div>
                                        <strong>Data Final:</strong> {endDate}
                                    </div>
                                    <div>
                                        <strong>Localização:</strong> {geolocation}
                                    </div>
                                    {images.length > 0 && (
                                        <div>
                                            <strong>Imagens:</strong>
                                            <div className="flex space-x-2">
                                                {images.map((image, index) => (
                                                    <img
                                                        key={index}
                                                        src={`storage/${image}`}  // Concatenando "storage/" antes do caminho da imagem
                                                        alt={`image-${index}`}
                                                        className="w-24 h-24 object-cover"
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        <div className="flex justify-end mt-4">
                            <button
                                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
                                onClick={() => setShowModal(false)} // Fecha o modal
                            >
                                Fechar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
