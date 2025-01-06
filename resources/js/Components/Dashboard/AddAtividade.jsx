import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { GoPlusCircle } from "react-icons/go";

export default function AddAtividade({ userId }) {
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        category_id: '',
        subcategory_id: '',
        description: '',
        start_date: '',
        end_date: '',
        geolocation: '',
        images: null,
        type: '',
        observations: '',
        lote: '',
    });
    const [categories, setCategories] = useState([]);
    const [subcategories, setSubcategories] = useState([]);
    const [loading, setLoading] = useState(false);

    // Carregar categorias
    useEffect(() => {
        axios
            .get('/api/restoration-activity-categories')
            .then((response) => {
                setCategories(response.data);
            })
            .catch((error) => {
                console.error('Erro ao buscar categorias:', error);
            });
    }, []);

    // Carregar subcategorias quando a categoria é selecionada
    const handleCategoryChange = (e) => {
        const { value } = e.target;
        setFormData((prev) => ({ ...prev, category_id: value, subcategory_id: '' }));

        if (value) {
            axios
                .get(`/api/restoration-activity-subcategories/${value}`)
                .then((response) => {
                    setSubcategories(response.data);
                })
                .catch((error) => {
                    console.error('Erro ao buscar subcategorias:', error);
                });
        } else {
            setSubcategories([]);
        }
    };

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
        payload.append('subcategory_id', formData.subcategory_id);
        payload.append('description', formData.description);
        payload.append('start_date', formData.start_date);
        payload.append('end_date', formData.end_date);
        payload.append('geolocation', formData.geolocation);
        payload.append('user_id', userId);
        payload.append('type', formData.type);
        payload.append('observations', formData.observations);
        payload.append('lote', formData.lote);

        if (formData.images) {
            Array.from(formData.images).forEach((file) => {
                payload.append('images[]', file);
            });
        }

        axios
            .post('/api/restoration-activities/', payload, {
                headers: { 'Content-Type': 'multipart/form-data' },
            })
            .then((response) => {
                Swal.fire({
                    icon: 'success',
                    title: 'Sucesso!',
                    text: 'Atividade cadastrada com sucesso.',
                }).then(() => {
                    window.location.href = `/dashboard`;
                });

                setShowModal(false);
                setFormData({
                    category_id: '',
                    subcategory_id: '',
                    description: '',
                    start_date: '',
                    end_date: '',
                    geolocation: '',
                    images: null,
                    type: '',
                    observations: '',
                    lote: '',
                });
            })
            .catch((error) => {
                Swal.fire({
                    icon: 'error',
                    title: 'Erro!',
                    text: 'Ocorreu um erro ao salvar a atividade. Tente novamente.',
                });
                console.error('Erro ao criar atividade:', error);
            })
            .finally(() => {
                setLoading(false);
            });
    };

    return (
        <div>
            <button
                className="text-sm px-4 py-2 bg-bfcblue text-white rounded-full hover:bg-blue-600 transition flex items-center"
                onClick={() => setShowModal(true)}
            >
                Adicionar
                <GoPlusCircle className="mx-1"/>
            </button>

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-96 lg:w-1/2 max-h-[90vh] overflow-auto">
                        <h2 className="text-lg font-bold mb-4">Adicionar Atividade</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="lg:grid gap-4 lg:grid-cols-2">
                                {/* Categoria */}
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Categoria
                                    </label>
                                    <select
                                        name="category_id"
                                        value={formData.category_id}
                                        onChange={handleCategoryChange}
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

                                {/* Subcategoria */}
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Atividade
                                    </label>
                                    <select
                                        name="subcategory_id"
                                        value={formData.subcategory_id}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="">Selecione uma atividade</option>
                                        {subcategories.map((subcategory) => (
                                            <option key={subcategory.id} value={subcategory.id}>
                                                {subcategory.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Descrição */}
                                <div className="mb-4 col-span-2">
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

                                {/* Data de Início */}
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

                                {/* Data de Término */}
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

                                {/* Geolocalização */}
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Geolocalização
                                    </label>
                                    <input
                                        type="text"
                                        name="geolocation"
                                        value={formData.geolocation}
                                        onChange={handleInputChange}
                                        placeholder="Insira a geolocalização"
                                        required
                                        className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>

                                {/* Tipo */}
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Tipo
                                    </label>
                                    <input
                                        type="text"
                                        name="type"
                                        value={formData.type}
                                        onChange={handleInputChange}
                                        className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>

                                {/* Observações */}
                                <div className="mb-4 col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Observações
                                    </label>
                                    <textarea
                                        name="observations"
                                        value={formData.observations}
                                        onChange={handleInputChange}
                                        className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                        rows="3"
                                    ></textarea>
                                </div>

                                {/* Lote */}
                                <div className="mb-4 col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Lote
                                    </label>
                                    <input
                                        type="text"
                                        name="lote"
                                        value={formData.lote}
                                        onChange={handleInputChange}
                                        className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>

                                {/* Imagens */}
                                <div className="mb-4 col-span-2">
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
                            </div>

                            <div className="mt-6 flex justify-between items-center">
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-bfcblue text-white rounded-full hover:bg-blue-600 disabled:opacity-50"
                                    disabled={loading}
                                >
                                    {loading ? 'Carregando...' : 'Salvar'}
                                </button>
                                <button
                                    type="button"
                                    className="px-4 py-2 bg-gray-300 text-black rounded-full hover:bg-gray-400"
                                    onClick={() => setShowModal(false)}
                                >
                                    Fechar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
