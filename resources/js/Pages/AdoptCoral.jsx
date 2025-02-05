
import Parceiros from "@/Components/AdoptCoral/Parceiros/Parceiros";
import About from "@/Components/AdoptCoral/About/About";
import AdoptProcess from "@/Components/AdoptCoral/AdoptProcess/AdoptProcess";
import AreaCards from "@/Components/AdoptCoral/AreaCards/AreaCards";
import Diff from "@/Components/AdoptCoral/Diff/Diff";
import Footer from "@/Components/AdoptCoral/Footer/Footer";
import Hero from "@/Components/AdoptCoral/Hero/Hero";
import Comunication from "@/Components/AdoptCoral/Importantion/Importantion";
import WhatIs from "@/Components/AdoptCoral/WhatIs/WhatIs";
import TextParallax from "@/Components/Home/TextParallax/TextParallax";
import Inner from "@/Components/Inner/Inner";
import NavBar from "@/Components/NavBar/NavBar";
import { Head } from "@inertiajs/react";

export default function AdoptCoral() {
    return (
        <main className="blueBackground">
            <Head title="Adote Um Coral" />
            <NavBar scrollEffect="true" />

            <Hero />

            <WhatIs 
                image={'./adocao.webp'}
                alt={'Imagem mesa de adoção de corais'}
                title={'Adote Corais e se engaje nas atividades realizadas pela Biofábrica de Corais.'}
                text={'Corresponde a um dos produtos de maior destaque da Biofábrica de Corais. E a adoção de corais, possui como premissa acelerar o programa de transplantação de corais BFC. '}
                text2={'Promove a conexão e o engajamento de pessoas de qualquer lugar do planeta com os recifes que manejamos. Conta com a tutela de pessoas físicas e jurídicas e a jornada de adoção dos tutores pode ser personalizada de acordo com os objetivos de um dado parceiro.'}
            />

            {/* <Diff /> */}

            <Parceiros />

            <Comunication />

            <About />

            <AreaCards />

            
            <AdoptProcess />

            <Footer />
        </main>


    );
}