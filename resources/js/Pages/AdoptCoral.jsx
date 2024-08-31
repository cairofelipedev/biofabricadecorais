
import About from "@/Components/AdoptCoral/About/About";
import AdoptProcess from "@/Components/AdoptCoral/AdoptProcess/AdoptProcess";
import AreaCards from "@/Components/AdoptCoral/AreaCards/AreaCards";
import Footer from "@/Components/AdoptCoral/Footer/Footer";
import Hero from "@/Components/AdoptCoral/Hero/Hero";
import WhatIs from "@/Components/AdoptCoral/WhatIs/WhatIs";
import TextParallax from "@/Components/Home/TextParallax/TextParallax";
import Inner from "@/Components/Inner/Inner";
import NavBar from "@/Components/NavBar/NavBar";
import { Head } from "@inertiajs/react";

export default function AdoptCoral() {
    return (
        <Inner key={'AdoptCoral'} blueBackgorund={true}>
            <Head title="Adote Um Coral" />
            {/* <NavBar scrollEffect="true" /> */}

            <Hero />

            <WhatIs 
                image={'./BANNER-03.jpg'}
                alt={'Imagem mesa de adoção de corais'}
                title={'O que é a Adpção de Corais?'}
                text={'É composta por um dos produtos de maior destaque da Biofábrica de Corais. A adoção de corais, que possui como premissa acelerar o programa de transplantação de corais BFC. E promove a conexão e o engajamento de pessoas de qualquer lugar do planeta com os recifes brasileiros. Até o momento, possui mais de 900 tutores de corais e empresas do setor turístico tem se destacado na promoção deste produto'}
            />

            <About />

            <AreaCards />

            <AdoptProcess />

            <Footer />
        </Inner>


    );
}