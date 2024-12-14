import Footer from "@/Components/Home/Footer/Footer";
import QuemSomos from "@/Components/About/Index";
import { Head } from "@inertiajs/react";
import HeroLoja from "@/Components/QuemSomos/Hero/Hero";
import NavBar from "@/Components/NavBar/NavBar";

export default function ProductCards() {
    return (
        <main>
            <Head title="Quem Somos" /> 
            <NavBar scrollEffect="true" />
            <HeroLoja />
            <QuemSomos />
            <Footer />

        </main>
    );
}
