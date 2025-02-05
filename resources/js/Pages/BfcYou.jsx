import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";
import Footer from "@/Components/Home/Footer/Footer";
import Inner from "@/Components/Inner/Inner";
import BfcYou from '@/Components/BfcYou/BfcYou';
import HeroExperiences from "@/Components/BfcYou/Hero/Hero";
import Comunication from "@/Components/BfcYou/Importantion/Importantion";
import WhatIs from "@/Components/BfcYou/WhatIs/WhatIs";
import Premios from "@/Components/Home/Premios/Premios";
import BannerProducts from "@/Components/BfcYou/BannersProducts/BannerProducts";
import Diff from "@/Components/BfcYou/Diff/Diff";
import Categories from "@/Components/BfcYou/Categories/Categories";


export default function Contact() {
    return (
        <>
            <Head title="Projetos" />
            <NavBar />
            <HeroExperiences />
            <WhatIs 
                image={'./bbfefvc.png'}
                alt={'Imagem mesa de Turismo Regenerativo'}
                title={'Envolve a Biofábrica de Corais, a comunidade local e os bioturistas na restauração dos recifes de corais. '}
                text={'Possui 3 categorias de produtos, a primeira corresponde a linha de vestuários da Biofábrica e acessórios,  enquanto a segunda e terceira categoria, correspondem a nossa colaboração com artistas e artesãos engajados na causa ambiental, onde oferecemos obras exclusivas produzidas pelos mesmos.'}
                text2={'Nesta jornada buscamos transcender as fronteiras do presencial e da arte, ligando pessoas em diferentes localidades com o trabalho de restauração ambiental promovido pela Biofábrica de Corais.'}
            />
            {/* <Diff />
            <Categories /> */}
            {/* <BfcYou /> */}
            <Footer />
        </>
    );
}
