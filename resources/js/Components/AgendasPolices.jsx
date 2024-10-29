import React from 'react';
import { FaLeaf, FaPlane, FaFlask, FaIndustry, FaCoins, FaBook, FaFish } from 'react-icons/fa'; // Exemplos de ícones do react-icons
import AreaProducts from '@/Components/Home/AreaProducts/AreaProducts';

const AgendasPolices = () => {
    return (
        <>
            <div className="container max-w-7xl mx-auto lg:px-24 px-10 py-[120px]">
                {/* Seção Atividade aderente a vários setores */}
                <h2 className="text-[22px] font-medium mb-4">Nosso alinhamento</h2>
                <p className='mb-[40px]'>Nossa iniciativa está fortemente alinhada com várias iniciativas globais, especialmente no contexto dos Objetivos de Desenvolvimento Sustentável (ODS) e das décadas temáticas da ONU. E também somos aderentes a várias agendas emergentes e políticas públicas, tratados relacionados aos corais.</p>
                
                <h2 className="text-[22px] font-medium mb-4">Atividade aderente a vários setores</h2>
                <ul className="grid grid-cols-2 gap-4 mb-8">
                    <li className="flex items-center space-x-4">
                        <div className='flex items-center justify-center bg-[#0049c4] rounded-[50%] w-[44px] h-[44px]'>
                            <FaLeaf className="text-[18px] text-[#fff]" />
                        </div>
                        <span className="text-[16px] font-medium text-[#727272]">Compensação ambiental</span>
                    </li>
                    <li className="flex items-center space-x-4">
                        <div className='flex items-center justify-center bg-[#0049c4] rounded-[50%] w-[44px] h-[44px]'>
                            <FaPlane className="text-[18px] text-[#fff]" />
                        </div>
                        <span className="text-[16px] font-medium text-[#727272]">Turístico</span>
                    </li>
                    <li className="flex items-center space-x-4">
                        <div className='flex items-center justify-center bg-[#0049c4] rounded-[50%] w-[44px] h-[44px]'>
                            <FaFlask className="text-[18px] text-[#fff]" />
                        </div>
                        <span className="text-[16px] font-medium text-[#727272]">Restauração ambiental</span>
                    </li>
                    <li className="flex items-center space-x-4">
                        <div className='flex items-center justify-center bg-[#0049c4] rounded-[50%] w-[44px] h-[44px]'>
                            <FaIndustry className="text-[18px] text-[#fff]" />
                        </div>
                        <span className="text-[16px] font-medium text-[#727272]">Farmacêutico</span>
                    </li>
                    <li className="flex items-center space-x-4">
                        <div className='flex items-center justify-center bg-[#0049c4] rounded-[50%] w-[44px] h-[44px]'>
                            <FaIndustry className="text-[18px] text-[#fff]" />
                        </div>
                        <span className="text-[16px] font-medium text-[#727272]">Indústria off-shore</span>
                    </li>
                    <li className="flex items-center space-x-4">
                        <div className='flex items-center justify-center bg-[#0049c4] rounded-[50%] w-[44px] h-[44px]'>
                            <FaCoins className="text-[18px] text-[#fff]" />
                        </div>
                        <span className="text-[16px] font-medium text-[#727272]">Créditos ambientais</span>
                    </li>
                    <li className="flex items-center space-x-4">
                        <div className='flex items-center justify-center bg-[#0049c4] rounded-[50%] w-[44px] h-[44px]'>
                            <FaBook className="text-[18px] text-[#fff]" />
                        </div>
                        <span className="text-[16px] font-medium text-[#727272]">Pesquisa e educação</span>
                    </li>
                    <li className="flex items-center space-x-4">
                        <div className='flex items-center justify-center bg-[#0049c4] rounded-[50%] w-[44px] h-[44px]'>
                            <FaFish className="text-[18px] text-[#fff]" />
                        </div>
                        <span className="text-[16px] font-medium text-[#727272]">Aquariofilia e outros</span>
                    </li>
                </ul>

                {/* Seção Aderente a agendas globais */}
                <h2 className="text-[22px] font-medium mb-4 pt-[20px]">Aderente a agendas globais</h2>
                <div className="grid grid-cols-2 md:grid-cols-8 gap-4 mb-8">
                    <img src="/agenda1.png" alt="global agenda 1" className="w-full h-auto rounded-md shadow-md" />
                    <img src="/agenda2.png" alt="global agenda 2" className="w-full h-auto rounded-md shadow-md" />
                    <img src="/agenda3.png" alt="global agenda 3" className="w-full h-auto rounded-md shadow-md" />
                    <img src="/agenda4.png" alt="global agenda 4" className="w-full h-auto rounded-md shadow-md" />
                    <img src="/agenda5.png" alt="global agenda 5" className="w-full h-auto rounded-md shadow-md" />
                    <img src="/agenda6.png" alt="global agenda 6" className="w-full h-auto rounded-md shadow-md" />
                    <img src="/agenda7.png" alt="global agenda 7" className="w-full h-auto rounded-md shadow-md" />
                    <img src="/agenda8.png" alt="global agenda 8" className="w-full h-auto rounded-md shadow-md" />
                </div>

                {/* Seção Pode se conectar com agendas socioambientais emergentes */}
                <h2 className="text-[22px] font-medium mb-4 pt-[20px] max-w-[500px]">Pode se conectar com agendas socioambientais emergentes como:</h2>
                <ul className="grid grid-cols-2 gap-4 mb-8">
                    <li className="flex items-center space-x-4">
                        <div className='flex items-center justify-center bg-[#0049c4] rounded-[50%] w-[44px] h-[44px]'>
                            <FaLeaf className="text-[18px] text-[#fff]" />
                        </div>
                        <span className="text-[16px] font-medium text-[#727272]">ESG</span>
                    </li>
                    <li className="flex items-center space-x-4">
                        <div className='flex items-center justify-center bg-[#0049c4] rounded-[50%] w-[44px] h-[44px]'>
                            <FaPlane className="text-[18px] text-[#fff]" />
                        </div>
                        <span className="text-[16px] font-medium text-[#727272]">Economia Circular</span>
                    </li>
                    <li className="flex items-center space-x-4">
                        <div className='flex items-center justify-center bg-[#0049c4] rounded-[50%] w-[44px] h-[44px]'>
                            <FaFlask className="text-[18px] text-[#fff]" />
                        </div>
                        <span className="text-[16px] font-medium text-[#727272]">Créditos de carbono</span>
                    </li>
                    <li className="flex items-center space-x-4">
                        <div className='flex items-center justify-center bg-[#0049c4] rounded-[50%] w-[44px] h-[44px]'>
                            <FaIndustry className="text-[18px] text-[#fff]" />
                        </div>
                        <span className="text-[16px] font-medium text-[#727272]">Créditos de Biodiversidade</span>
                    </li>
                    <li className="flex items-center space-x-4">
                        <div className='flex items-center justify-center bg-[#0049c4] rounded-[50%] w-[44px] h-[44px]'>
                            <FaIndustry className="text-[18px] text-[#fff]" />
                        </div>
                        <span className="text-[16px] font-medium text-[#727272]">Créditos de Reciclagem</span>
                    </li>
                </ul>
            </div>
        </>
    );
};

export default AgendasPolices;
