import Footer from "@/Components/Home/Footer/Footer";
import About from "@/Components/About/Index";
import { Head } from "@inertiajs/react";
import HeroLoja from "@/Components/QuemSomos/Hero/Hero";


export default function ProductCards() {
    return (
        <main>
            <Head title="Quem Somos" /> 
            <HeroLoja />
            <About />
            <Footer />

        </main>
    );
}
