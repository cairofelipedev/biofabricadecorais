import React from 'react';
import { FaLeaf, FaPlane, FaFlask, FaIndustry, FaCoins, FaBook, FaFish } from 'react-icons/fa'; // Exemplos de ícones do react-icons
import AreaProducts from '@/Components/Home/AreaProducts/AreaProducts';
import HeroExperiences from './Agendas/Hero/Hero';
import style from './Agendas/css/Agendas.module.scss'
import About from './Agendas/About/About';
import Aderente from './Agendas/Aderente/Aderente';
import Comunication from './Agendas/Comunication/Comunication';

const AgendasPolices = () => {
    return (
        <>
            <HeroExperiences />
            <div className="container max-w-7xl mx-auto lg:px-24 px-10 py-[120px]">
            
                <About />

                <Aderente />


                <div className={style.container}>
                    <div className={style.iconDecor}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"><path d="M256 64l128 0 0 64-128 0 0-64zM240 0c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48l48 0 0 32L32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0 0 32-48 0c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48l160 0c26.5 0 48-21.5 48-48l0-96c0-26.5-21.5-48-48-48l-48 0 0-32 256 0 0 32-48 0c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48l160 0c26.5 0 48-21.5 48-48l0-96c0-26.5-21.5-48-48-48l-48 0 0-32 96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-256 0 0-32 48 0c26.5 0 48-21.5 48-48l0-96c0-26.5-21.5-48-48-48L240 0zM96 448l0-64 128 0 0 64L96 448zm320-64l128 0 0 64-128 0 0-64z"/></svg>
                    </div>
                    <h2>Atividade aderente a vários setores</h2>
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
                </div>

                {/* Seção Pode se conectar com agendas socioambientais emergentes */}
                <div className={style.container}>
                    <div className={style.iconDecor}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"><path d="M579.8 267.7c56.5-56.5 56.5-148 0-204.5c-50-50-128.8-56.5-186.3-15.4l-1.6 1.1c-14.4 10.3-17.7 30.3-7.4 44.6s30.3 17.7 44.6 7.4l1.6-1.1c32.1-22.9 76-19.3 103.8 8.6c31.5 31.5 31.5 82.5 0 114L422.3 334.8c-31.5 31.5-82.5 31.5-114 0c-27.9-27.9-31.5-71.8-8.6-103.8l1.1-1.6c10.3-14.4 6.9-34.4-7.4-44.6s-34.4-6.9-44.6 7.4l-1.1 1.6C206.5 251.2 213 330 263 380c56.5 56.5 148 56.5 204.5 0L579.8 267.7zM60.2 244.3c-56.5 56.5-56.5 148 0 204.5c50 50 128.8 56.5 186.3 15.4l1.6-1.1c14.4-10.3 17.7-30.3 7.4-44.6s-30.3-17.7-44.6-7.4l-1.6 1.1c-32.1 22.9-76 19.3-103.8-8.6C74 372 74 321 105.5 289.5L217.7 177.2c31.5-31.5 82.5-31.5 114 0c27.9 27.9 31.5 71.8 8.6 103.9l-1.1 1.6c-10.3 14.4-6.9 34.4 7.4 44.6s34.4 6.9 44.6-7.4l1.1-1.6C433.5 260.8 427 182 377 132c-56.5-56.5-148-56.5-204.5 0L60.2 244.3z"/></svg>
                    </div>
                    <h2>Pode se conectar com agendas <br /> socioambientais emergentes como:</h2>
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
            </div>

            <Comunication />
        </>
    );
};

export default AgendasPolices;
