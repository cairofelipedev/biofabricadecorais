import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaCalendarAlt } from 'react-icons/fa';
import AddAtividade from "@/Components/Dashboard/AddAtividade";
import EditAtividade from "@/Components/Dashboard/EditAtividade";
import ViewAtividade from "@/Components/Dashboard/ViewAtividade"; // Importe o componente de visualização

export default function RestorationActivitiesList({ userId }) {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showEditModal, setShowEditModal] = useState(false);
    const [activityIdToEdit, setActivityIdToEdit] = useState(null);
    const [showViewModal, setShowViewModal] = useState(false);
    const [activityIdToView, setActivityIdToView] = useState(null);

    useEffect(() => {
        axios
            .get(`/api/restoration-activities/`)
            .then((response) => {
                setActivities(response.data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Erro ao buscar as atividades de restauração:", error);
                setLoading(false);
            });
    }, []);

    const formatDate = (dateString) => {
        const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR', options);
    };

    const handleEditClick = (id) => {
        setActivityIdToEdit(id);
        setShowEditModal(true);
    };

    const handleViewClick = (id) => {
        setActivityIdToView(id);
        setShowViewModal(true);
    };

    return (
        <div className="container mx-auto p-4">
            <div className="flex justify-between py-2">
                <h1 className="text-xl font-semibold mb-4">Suas Atividades de Restauração</h1>
                <AddAtividade userId={userId} />
            </div>

            {loading ? (
                <p>Carregando...</p>
            ) : activities.length === 0 ? (
                <p>Nenhuma atividade encontrada.</p>
            ) : (
                <ul className="space-y-4">
                    {activities.map((activity) => (
                        <li
                            key={activity.id}
                            className="p-4 border rounded-lg shadow-md bg-white hover:bg-gray-50 transition"
                        >
                            <h2 className="text-xl font-semibold">{activity.category.name || 'Atividade sem nome'}</h2>
                            <p className="text-gray-600">{activity.description || 'Sem descrição disponível'}</p>
                            <div className="flex items-center text-gray-500 mt-2">
                                <FaCalendarAlt className="mr-2" />
                                <span>
                                    {activity.created_at ? formatDate(activity.created_at) : 'Data não disponível'}
                                </span>
                            </div>
                            <div className="flex justify-end space-x-4 mt-4">
                                <button
                                    onClick={() => handleEditClick(activity.id)} // Abre o modal de edição
                                    className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
                                >
                                    Editar
                                </button>
                                <button
                                    onClick={() => handleViewClick(activity.id)} // Abre o modal de visualização
                                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                                >
                                    Visualizar
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            {/* Modal de Edição */}
            {showEditModal && (
                <EditAtividade
                    userId={userId}
                    activityId={activityIdToEdit}
                    showModal={showEditModal}
                    setShowModal={setShowEditModal}
                />
            )}

            {/* Modal de Visualização */}
            {showViewModal && (
                <ViewAtividade
                    activityId={activityIdToView}
                    showModal={showViewModal}
                    setShowModal={setShowViewModal}
                />
            )}
        </div>
    );
}
