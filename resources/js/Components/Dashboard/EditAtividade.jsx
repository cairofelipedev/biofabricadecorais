import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

export default function EditAtividade({ userId, activityId, showModal, setShowModal }) {
    const [formData, setFormData] = useState({
        category_id: '',
        description: '',
        start_date: '',
        end_date: '',
        geolocation: '',
        images: null,
    });
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);

    // Buscar categorias e dados da atividade ao carregar o componente
    useEffect(() => {
        axios
            .get('/api/restoration-activity-categories')
            .then((response) => {
                setCategories(response.data);
            })
            .catch((error) => {
                console.error('Erro ao buscar categorias:', error);
            });

        // Carregar os dados da atividade que será editada
        axios
            .get(`/api/restoration-activities/${activityId}`)
            .then((response) => {
                const activity = response.data;
                setFormData({
                    category_id: activity.category_id,
                    description: activity.description,
                    start_date: activity.start_date.split('T').join(' '), // Ajuste para datetime-local
                    end_date: activity.end_date.split('T').join(' '),     // Ajuste para datetime-local
                    geolocation: activity.geolocation,
                    images: null, // Opcional: você pode implementar a visualização das imagens aqui
                });
            })
            .catch((error) => {
                console.error('Erro ao carregar atividade:', error);
            });
    }, [activityId]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        setFormData((prev) => ({ ...prev, images: e.target.files }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        const payload = new FormData();
        payload.append('category_id', formData.category_id);
        payload.append('description', formData.description);
        payload.append('user_id', userId);
        payload.append('start_date', formData.start_date);
        payload.append('end_date', formData.end_date);
        payload.append('geolocation', formData.geolocation);

        if (formData.images) {
            Array.from(formData.images).forEach((file) => {
                payload.append('images[]', file);
            });
        }

        axios
            .put(`/api/restoration-activities/${activityId}`, payload, {
                headers: { 'Content-Type': 'application/json' },
            })
            .then((response) => {
                console.log('Atividade editada:', response.data);
                setShowModal(false);
                setFormData({
                    category_id: '',
                    description: '',
                    start_date: '',
                    end_date: '',
                    geolocation: '',
                    images: null,
                });

                Swal.fire({
                    icon: 'success',
                    title: 'Sucesso!',
                    text: 'Atividade editada com sucesso.',
                });

                // window.location.href = `/dashboard`;
            })
            .catch((error) => {
                console.error('Erro ao editar atividade:', error);
                Swal.fire({
                    icon: 'error',
                    title: 'Erro!',
                    text: 'Não foi possível editar a atividade.',
                });
            })
            .finally(() => {
                setLoading(false);
            });
    };

    return (
        <div>
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                        <h2 className="text-lg font-bold mb-4">Editar Atividade</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Categoria
                                </label>
                                <select
                                    name="category_id"
                                    value={formData.category_id}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option value="">Selecione uma categoria</option>
                                    {categories.map((category) => (
                                        <option key={category.id} value={category.id}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Descrição
                                </label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                    rows="3"
                                ></textarea>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Data de Início
                                </label>
                                <input
                                    type="datetime-local"
                                    name="start_date"
                                    value={formData.start_date}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Data de Término
                                </label>
                                <input
                                    type="datetime-local"
                                    name="end_date"
                                    value={formData.end_date}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Geolocalização
                                </label>
                                <input
                                    type="text"
                                    name="geolocation"
                                    value={formData.geolocation}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Imagens
                                </label>
                                <input
                                    type="file"
                                    name="images"
                                    multiple
                                    onChange={handleFileChange}
                                    className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                />
                            </div>
                            <div className="flex justify-end space-x-4">
                                <button
                                    type="button"
                                    className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                                    disabled={loading}
                                >
                                    {loading ? 'Enviando...' : 'Salvar Alterações'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
