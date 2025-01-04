import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaCalendarAlt } from 'react-icons/fa';
import AddAtividade from "@/Components/Dashboard/AddAtividade";

export default function RestorationActivitiesList({ userId }) {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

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
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
