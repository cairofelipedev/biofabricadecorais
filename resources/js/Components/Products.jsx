import React from 'react';
import { FaMapMarkedAlt, FaSeedling, FaHandsHelping } from 'react-icons/fa'; // Exemplos de ícones do react-icons
import AreaProducts from './Home/AreaProducts/AreaProducts';
import BannerProducts from './BfcYou/BannersProducts/BannerProducts';
import HeroExperiences from './Products/Hero/Hero';
import NossaAtuacao from './Products/NossaAtuacao/NossaAtuacao';
import Faixa from './Products/Faixa/Faixa';

const BioFabPage = () => {
    return (
        <>
            {/* <div className="container max-w-7xl mx-auto lg:px-24 px-10 pt-[120px]">

                <h1 className="text-[28px] mb-6">Produtos</h1>

                <p className="text-[15px] mb-4">
                    A BioFábrica de Corais é uma startup de Biotecnologia, que possui como foco promover a restauração e resiliência recifal, a partir do uso de ferramentas biotecnológicas, integrando-se a perspectivas locais, de forma multidisciplinar.
                </p>
                <p className="text-[15px] mb-4">
                    Nesse contexto, a BioFábrica desenvolve e opera uma série de produtos, processos e serviços que podem ser comercializados a partir de 3 contextos: 
                </p>

                <ul className="list-disc list-inside text-[15px] mb-6 pl-[20px]">
                    <li>Quando o ambiente recifal que vamos trabalhar está definido e vamos viabilizar que o mesmo seja manejado;</li>
                    <li>Quando o ambiente recifal não está definido e vamos desenvolver tecnologias e processos, com foco em P&D que possam viabilizar que uma dada região ou espécie possa ser manejada;</li>
                    <li>E em atividades correlatas, que viabilizam nossa atividade fim, restaurar corais.</li>
                </ul>

            </div> */}

            <HeroExperiences />

            <NossaAtuacao />

            <Faixa />
            {/* <AreaProducts onePage={true}/> */}
            <BannerProducts />
        </>
    );
};

export default BioFabPage;
