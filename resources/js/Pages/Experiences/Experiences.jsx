import Footer from "@/Components/AdoptCoral/Footer/Footer";
import About from "@/Components/Experiences/About/About";
import HeroExperiences from "@/Components/Experiences/Hero/Hero";
import AdoptProcess from "@/Components/Experiences/AdoptProcess/AdoptProcess";
import TextParallax from "@/Components/Experiences/TextParallax/TextParallax";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";
import WhatIs from "@/Components/AdoptCoral/WhatIs/WhatIs";
import Comunication from "@/Components/Experiences/Importantion/Importantion";
import Premios from "@/Components/Home/Premios/Premios";
import Diff from "@/Components/Experiences/Diff/Diff";
import Parceiros from "@/Components/About/Parceiros/Parceiros";
import VideoArea from "@/Components/About/VideosArea/VideosArea";



export default function ProductCards() {
    return (
        <main className="blueBackground">
            <Head title="Turismo Regenerativo" />
            
            <NavBar scrollEffect="true" />

            <HeroExperiences />

            <WhatIs 
                image={'./turismo.webp'}
                alt={'Imagem mesa de Turismo Regenerativo'}
                title={'Envolve a Biofábrica de Corais, a comunidade local e os bioturistas na restauração dos recifes de corais. '}
                text={'Sua execução corresponde à última etapa da aplicação da Metodologia Biofábrica de Corais de Restauração Recifal e é um meio de escalonar as atividades de restauração da Biofábrica em um dado território.'}
                text2={'Premiado no mercado do turismo, já contou com mais de 400 visitantes no cultivo de cerca de 2.000 corais em Porto de Galinhas (Ipojuca, PE) em uma jornada imersiva de sustentabilidade e impacto social.'}
            />

            {/* <Diff />

            <VideoArea onePage={true}/> */}

            <Premios onePage={true}/>

            <About />

            <Comunication />

            <AdoptProcess />

            <Footer />

        </main>
    );
}
