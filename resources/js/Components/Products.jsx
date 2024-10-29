import React from 'react';
import { FaMapMarkedAlt, FaSeedling, FaHandsHelping } from 'react-icons/fa'; // Exemplos de ícones do react-icons
import AreaProducts from './Home/AreaProducts/AreaProducts';

const BioFabPage = () => {
    return (
        <>
            <div className="container max-w-7xl mx-auto lg:px-24 px-10 pt-[120px]">
                {/* Título */}
                <h1 className="text-[28px] mb-6">Produtos</h1>

                {/* Descrição */}
                <p className="text-[15px] mb-4">
                    A BioFábrica de Corais é uma startup de Biotecnologia, que possui como foco promover a restauração e resiliência recifal, a partir do uso de ferramentas biotecnológicas, integrando-se a perspectivas locais, de forma multidisciplinar.
                </p>
                <p className="text-[15px] mb-4">
                    Nesse contexto, a BioFábrica desenvolve e opera uma série de produtos, processos e serviços que podem ser comercializados a partir de 3 contextos:
                </p>

                <ul className="list-disc list-inside text-[15px] mb-6 pl-[20px]">
                    <li>Quando o ambiente recifal que vamos trabalhar está definido e vamos viabilizar que o mesmo seja manejado.</li>
                    <li>Quando o ambiente recifal não está definido e vamos desenvolver tecnologias e processos, com foco em P&D, que possam viabilizar que uma dada região ou espécie possa ser manejada.</li>
                    <li>Em atividades correlatas, que viabilizam nossa atividade fim, restaurar corais.</li>
                </ul>

                {/* Título Programas */}
                <h2 className="text-[28px] mb-[20px] mt-[60px]">E que são executados a partir de programas:</h2>

                {/* Programa de Mapeamento e Monitoramento */}
                <div className="mb-8">
                    <h3 className="flex gap-[10px] items-center text-[18px] font-semibold mb-2">
                        <div className='flex items-center justify-center bg-[#0049c4] rounded-[50%] w-[44px] h-[44px]'>
                            <FaMapMarkedAlt className="text-[18px] text-[#fff]" />
                        </div>
                        Programa de Mapeamento e Monitoramento
                    </h3>
                    <ul className="list-disc list-inside mt-[20px] pl-[20px]">
                        <li className='text-[15px]'>
                            <strong>Mapeamento autônomo:</strong> Atividade realizada em sítios pré-determinados, que consiste em mapear e monitorar regiões que ainda não trabalhamos.
                        </li>
                    </ul>
                </div>

                {/* Programa de Transplantação de Corais */}
                <div className="mb-8">
                    <h3 className="flex gap-[10px] items-center text-[18px] font-semibold mb-2">
                        <div className='flex items-center justify-center bg-[#0049c4] rounded-[50%] w-[44px] h-[44px]'>
                            <FaSeedling className="text-[18px] text-[#fff]" />
                        </div>
                        Programa de Transplantação de Corais
                    </h3>
                    <ul className="list-disc list-inside text-[15px] mt-[20px] pl-[20px]">
                        <li>
                            <strong>Montagem dos ciclos de cultivo nos berçários:</strong> Atividade de coleta, transporte, produção e fixação de nubbins de transplante nos locais de cultivo.
                        </li>
                        <li>
                            <strong>Montagem dos ciclos de cultivo nos pacotes de transplantação autônomo:</strong> Atividade de transporte, produção e fixação de nubbins nos pacotes de transplantação.
                        </li>
                        <li>
                            <strong>Monitoramento das colônias via mergulho autônomo:</strong> Atividade de monitoramento do crescimento e sobrevivência dos transplantes.
                        </li>
                    </ul>
                </div>

                {/* Programa de Sensibilização */}
                <div className="mb-8">
                    <h3 className="flex gap-[10px] items-center text-[18px] font-semibold mb-2">
                        <div className='flex items-center justify-center bg-[#0049c4] rounded-[50%] w-[44px] h-[44px]'>
                            <FaHandsHelping className="text-[18px] text-[#fff]" />
                        </div>
                        Programa de Sensibilização
                    </h3>
                    <ul className="list-disc list-inside text-[15px] mt-[20px] pl-[20px]">
                        <li>
                            <strong>Produção de conteúdo de sensibilização:</strong> Atividade realizada de forma prévia a uma ação de sensibilização.
                        </li>
                        <li>
                            <strong>Difusão de conteúdo:</strong> Atividade realizada em sítios pré-determinados, que consiste em executar ações educativas.
                        </li>
                    </ul>
                </div>
            </div>
            <AreaProducts />
        </>
    );
};

export default BioFabPage;
