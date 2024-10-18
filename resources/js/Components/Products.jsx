import React from 'react';
import { FaMapMarkedAlt, FaSeedling, FaHandsHelping } from 'react-icons/fa'; // Exemplos de ícones do react-icons
import AreaProducts from './Home/AreaProducts/AreaProducts';

const BioFabPage = () => {
    return (
        <>
            <div className="container mx-auto p-6 pt-40">
                {/* Título */}
                <h1 className="text-3xl font-bold mb-6">Produtos</h1>

                {/* Descrição */}
                <p className="text-lg mb-4">
                    A BioFábrica de Corais é uma startup de Biotecnologia, que possui como foco promover a restauração e resiliência recifal, a partir do uso de ferramentas biotecnológicas, integrando-se a perspectivas locais, de forma multidisciplinar.
                </p>
                <p className="text-lg mb-4">
                    Nesse contexto, a BioFábrica desenvolve e opera uma série de produtos, processos e serviços que podem ser comercializados a partir de 3 contextos:
                </p>

                <ul className="list-disc list-inside mb-6">
                    <li>Quando o ambiente recifal que vamos trabalhar está definido e vamos viabilizar que o mesmo seja manejado.</li>
                    <li>Quando o ambiente recifal não está definido e vamos desenvolver tecnologias e processos, com foco em P&D, que possam viabilizar que uma dada região ou espécie possa ser manejada.</li>
                    <li>Em atividades correlatas, que viabilizam nossa atividade fim, restaurar corais.</li>
                </ul>

                {/* Título Programas */}
                <h2 className="text-2xl font-bold mb-4">E que são executados a partir de programas:</h2>

                {/* Programa de Mapeamento e Monitoramento */}
                <div className="mb-8">
                    <h3 className="flex items-center text-xl font-semibold mb-2">
                        <FaMapMarkedAlt className="text-bfcblue text-4xl mr-2" />
                        Programa de Mapeamento e Monitoramento
                    </h3>
                    <ul className="list-disc list-inside">
                        <li>
                            <strong>Mapeamento autônomo:</strong> Atividade realizada em sítios pré-determinados, que consiste em mapear e monitorar regiões que ainda não trabalhamos.
                        </li>
                    </ul>
                </div>

                {/* Programa de Transplantação de Corais */}
                <div className="mb-8">
                    <h3 className="flex items-center text-xl font-semibold mb-2">
                        <FaSeedling className="text-bfcblue text-4xl mr-2" />
                        Programa de Transplantação de Corais
                    </h3>
                    <ul className="list-disc list-inside">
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
                    <h3 className="flex items-center text-xl font-semibold mb-2">
                        <FaHandsHelping className="text-bfcblue text-4xl mr-2" />
                        Programa de Sensibilização
                    </h3>
                    <ul className="list-disc list-inside">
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
