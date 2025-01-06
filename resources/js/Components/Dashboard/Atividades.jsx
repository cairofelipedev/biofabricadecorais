import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaCalendarAlt } from 'react-icons/fa';
import AddAtividade from "@/Components/Dashboard/AddAtividade";
import EditAtividade from "@/Components/Dashboard/EditAtividade";
import ViewAtividade from "@/Components/Dashboard/ViewAtividade"; // Importe o componente de visualização
import { BiSolidEdit } from "react-icons/bi";
import { IoOpenOutline } from "react-icons/io5";
import { FaMapLocation } from "react-icons/fa6";

import { FaRegClock } from "react-icons/fa";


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
                console.log(response.data)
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
                <h1 className="lg:text-xl text-md font-regular mb-4">Suas Atividades de Restauração</h1>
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
                            <div className="lg:grid lg:grid-cols-4">
                                <div>
                                    <h2 className="text-xl font-semibold">{activity.category.name || 'Atividade sem nome'}</h2>
                                    <p className="text-gray-600">
                                        {activity.subcategory && activity.subcategory.name ? activity.subcategory.name : 'Sem atividade disponível'}
                                    </p>
                                    <p className="text-gray-600">
                                        <span className="font-semibold">Tipo:</span> {activity.type && activity.type ? activity.type : 'Sem tipo de operação disponível'}
                                    </p>
                                    <div className="flex items-center text-gray-500 mt-2">
                                        <FaCalendarAlt className="mr-2" />
                                        <span>
                                            {activity.created_at ? formatDate(activity.created_at) : 'Data não disponível'}
                                        </span>
                                    </div>
                                </div>
                                <div className="text-gray-700 col-span-2">
                                    <div className="flex items-center">
                                        <FaRegClock className="mx-0.5" />
                                        Início: {activity.start_date}
                                    </div>
                                    <div className="flex items-center">
                                        <FaRegClock className="mx-0.5" />
                                        Fim: {activity.end_date}
                                    </div>
                                    <div className="flex items-center">
                                        <FaMapLocation className="mx-0.5" />
                                        {activity.geolocation}
                                    </div>
                                </div>
                                <div className="py-4">
                                    <div className="py-1">
                                        <button
                                            onClick={() => handleEditClick(activity.id)} // Abre o modal de edição
                                            className="w-32 justify-center px-4 py-2 bg-bfcblue text-sm text-white rounded-full transition flex items-center"
                                        >
                                            Editar
                                            <BiSolidEdit />
                                        </button>
                                    </div>
                                    <div>
                                        <button
                                            onClick={() => handleViewClick(activity.id)} // Abre o modal de visualização
                                            className="w-32 justify-center px-4 py-2 bg-bfcblue text-sm text-white rounded-full transition flex items-center"
                                        >
                                            Visualizar
                                            <IoOpenOutline className="mx-0.5" />

                                        </button>
                                    </div>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            )
            }

            {/* Modal de Edição */}
            {
                showEditModal && (
                    <EditAtividade
                        userId={userId}
                        activityId={activityIdToEdit}
                        showModal={showEditModal}
                        setShowModal={setShowEditModal}
                    />
                )
            }

            {/* Modal de Visualização */}
            {
                showViewModal && (
                    <ViewAtividade
                        activityId={activityIdToView}
                        showModal={showViewModal}
                        setShowModal={setShowViewModal}
                    />
                )
            }
        </div >
    );
}
