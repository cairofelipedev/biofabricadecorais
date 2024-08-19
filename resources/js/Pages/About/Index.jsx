import Footer from "@/Components/AdoptCoral/Footer/Footer";
import About from "@/Components/About/Index";
import HeroExperiences from "@/Components/Experiences/Hero/Hero";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";


export default function ProductCards() {
    return (
        <main>
            <Head title="Turismo Regenrativo" />
            <NavBar scrollEffect="true" />
            <HeroExperiences />
            <About />
            <Footer />

        </main>
    );
}
