import React from 'react';
import { FaLeaf, FaPlane, FaFlask, FaIndustry, FaCoins, FaBook, FaFish } from 'react-icons/fa'; // Exemplos de ícones do react-icons

const AgendasPolices = () => {
    return (
        <div className="container mx-auto p-6 lg:pt-40 pt-32">
            {/* Seção Atividade aderente a vários setores */}
            <h2 className="text-2xl font-bold mb-4">Atividade aderente a vários setores</h2>
            <ul className="grid grid-cols-2 gap-4 mb-8">
                <li className="flex items-center space-x-4">
                    <FaLeaf className="text-xl text-green-500" />
                    <span className="text-lg">Compensação ambiental</span>
                </li>
                <li className="flex items-center space-x-4">
                    <FaPlane className="text-xl text-green-500" />
                    <span className="text-lg">Turístico</span>
                </li>
                <li className="flex items-center space-x-4">
                    <FaFlask className="text-xl text-green-500" />
                    <span className="text-lg">Restauração ambiental</span>
                </li>
                <li className="flex items-center space-x-4">
                    <FaIndustry className="text-xl text-green-500" />
                    <span className="text-lg">Farmacêutico</span>
                </li>
                <li className="flex items-center space-x-4">
                    <FaIndustry className="text-xl text-green-500" />
                    <span className="text-lg">Indústria off-shore</span>
                </li>
                <li className="flex items-center space-x-4">
                    <FaCoins className="text-xl text-green-500" />
                    <span className="text-lg">Créditos ambientais</span>
                </li>
                <li className="flex items-center space-x-4">
                    <FaBook className="text-xl text-green-500" />
                    <span className="text-lg">Pesquisa e educação</span>
                </li>
                <li className="flex items-center space-x-4">
                    <FaFish className="text-xl text-green-500" />
                    <span className="text-lg">Aquariofilia e outros</span>
                </li>
            </ul>

            {/* Seção Aderente a agendas globais */}
            <h2 className="text-2xl font-bold mb-4">Aderente a agendas globais</h2>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
                <img src="https://via.placeholder.com/150" alt="global agenda 1" className="w-full h-auto rounded-md shadow-md" />
                <img src="https://via.placeholder.com/150" alt="global agenda 2" className="w-full h-auto rounded-md shadow-md" />
                <img src="https://via.placeholder.com/150" alt="global agenda 3" className="w-full h-auto rounded-md shadow-md" />
                <img src="https://via.placeholder.com/150" alt="global agenda 4" className="w-full h-auto rounded-md shadow-md" />
                <img src="https://via.placeholder.com/150" alt="global agenda 5" className="w-full h-auto rounded-md shadow-md" />
                <img src="https://via.placeholder.com/150" alt="global agenda 6" className="w-full h-auto rounded-md shadow-md" />
                <img src="https://via.placeholder.com/150" alt="global agenda 7" className="w-full h-auto rounded-md shadow-md" />
                <img src="https://via.placeholder.com/150" alt="global agenda 8" className="w-full h-auto rounded-md shadow-md" />
                <img src="https://via.placeholder.com/150" alt="global agenda 9" className="w-full h-auto rounded-md shadow-md" />
                <img src="https://via.placeholder.com/150" alt="global agenda 10" className="w-full h-auto rounded-md shadow-md" />
            </div>

            {/* Seção Pode se conectar com agendas socioambientais emergentes */}
            <h2 className="text-2xl font-bold mb-4">Pode se conectar com agendas socioambientais emergentes como:</h2>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                <img src="https://via.placeholder.com/150" alt="socio-environmental agenda 1" className="w-full h-auto rounded-md shadow-md" />
                <img src="https://via.placeholder.com/150" alt="socio-environmental agenda 2" className="w-full h-auto rounded-md shadow-md" />
                <img src="https://via.placeholder.com/150" alt="socio-environmental agenda 3" className="w-full h-auto rounded-md shadow-md" />
                <img src="https://via.placeholder.com/150" alt="socio-environmental agenda 4" className="w-full h-auto rounded-md shadow-md" />
                <img src="https://via.placeholder.com/150" alt="socio-environmental agenda 5" className="w-full h-auto rounded-md shadow-md" />
            </div>
        </div>
    );
};

export default AgendasPolices;
