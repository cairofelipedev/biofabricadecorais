import BannersHome from "@/Components/Home/Hero/BannersHome";

import About from "@/Components/Home/About/About";
import ProductCards from "@/Components/Home/ProductCards/ProductCards";
import Products from "@/Components/Home/Products/Products";
import Cases from "@/Components/Home/Cases/Cases";
import Footer from "@/Components/Home/Footer/Footer";
import Hero from "@/Components/Home/Hero/Hero";
import CarroucelPartnerships from "@/Components/Home/CarroucelPartnerships/CarroucelPartnerships";
import Parceiros from "@/Components/Home/Parceiros/Parceiros";
import { Head } from "@inertiajs/react";
import AreaProducts from "@/Components/Home/AreaProducts/AreaProducts";
import TextParallax from "@/Components/Home/TextParallax/TextParallax";
import NavBar from "@/Components/NavBar/NavBar";
import Inner from "@/Components/Inner/Inner";
import Importantion from "@/Components/Home/Importantion/Importantion";
import Comunication from "@/Components/Home/Comunication/Comunication";
import Premios from "@/Components/Home/Premios/Premios";
import Instagram from "@/Components/Home/Instagram/Instagram";
import UniversoBFC from "@/Components/Home/UniversoBFC/UniversoBFC";
import Parceiros2 from "@/Components/Home/Parceiros2/Parceiros2";
import InstagramFeed from "@/Components/Instagram/Instagram";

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
            <Instagram />
            <UniversoBFC />
            {/* <InstagramFeed /> */}
            <Footer />
        </>
    );
}
