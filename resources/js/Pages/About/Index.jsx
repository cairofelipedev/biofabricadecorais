import Footer from "@/Components/Home/Footer/Footer";
import About from "@/Components/About/Index";
import HeroExperiences from "@/Components/Experiences/Hero/Hero";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";


export default function ProductCards() {
    return (
        <main>
            <Head title="Quem Somos" />
            <NavBar scrollEffect="true" />
            <HeroExperiences />
            <About />
            <Footer />

        </main>
    );
}
