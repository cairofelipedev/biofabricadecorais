import Footer from "@/Components/AdoptCoral/Footer/Footer";
import About from "@/Components/Experiences/About/About";
import HeroExperiences from "@/Components/Experiences/Hero/Hero";
import AdoptProcess from "@/Components/Experiences/AdoptProcess/AdoptProcess";
import TextParallax from "@/Components/Experiences/TextParallax/TextParallax";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";
import WhatIs from "@/Components/AdoptCoral/WhatIs/WhatIs";


export default function ProductCards() {
    return (
        <main className="blueBackground">
            <Head title="Turismo Regenerativo" />
            {/* <NavBar scrollEffect="true" /> */}
            <HeroExperiences />

            <WhatIs 
                image={'./BANNER-07.jpg'}
                alt={'Imagem mesa de Turismo Regenerativo'}
                title={'O que é o Turismo Regenerativo?'}
                text={'Programa exclusivo no Brasil. Envolve a Biofábrica de Corais, a comunidade local e os turistas na restauração dos recifes de corais. Sua execução, corresponde a última etapa da aplicação da Metodologia Biofábrica de Corais de Restauração Recifal e é um meio de escalonar as atividades de restauração da Biofábrica em um dado território.'}
            />

            <About />

            <TextParallax />

            <AdoptProcess />

            <Footer />

        </main>
    );
}
