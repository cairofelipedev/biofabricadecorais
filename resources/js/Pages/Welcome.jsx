import BannersHome from "@/Components/Home/Hero/BannersHome";

import About from "@/Components/Home/About/About";
import Products from "@/Components/Home/Products/Products";
import Footer from "@/Components/Home/Footer/Footer";
import Parceiros from "@/Components/Home/Parceiros/Parceiros";
import { Head } from "@inertiajs/react";
import AreaProducts from "@/Components/Home/AreaProducts/AreaProducts";
import NavBar from "@/Components/NavBar/NavBar";
import Importantion from "@/Components/Home/Importantion/Importantion";
import Comunication from "@/Components/Home/Comunication/Comunication";
import Premios from "@/Components/Home/Premios/Premios";
import UniversoBFC from "@/Components/Home/UniversoBFC/UniversoBFC";

export default function Home() {
    return (
        <>
            <Head title="Página Inicial" />
            <NavBar scrollEffect="true" />
            {/* <Hero /> */}
            <BannersHome />
            <About />
            <Importantion />
            {/* <ProductCards /> */}
            <AreaProducts />
            <Products />
            {/* <Cases /> */}
            {/* <TextParallax /> */}
            <Parceiros />
            {/* <Parceiros2 /> */}
            <Comunication />
            <Premios />
            <UniversoBFC />
            {/* <InstagramFeed /> */}
            <Footer />
        </>
    );
}
