import Footer from "@/Components/AdoptCoral/Footer/Footer";
import About from "@/Components/Experiences/About/About";
import HeroExperiences from "@/Components/Experiences/Hero/Hero";
import AdoptProcess from "@/Components/Experiences/AdoptProcess/AdoptProcess";
import TextParallax from "@/Components/Experiences/TextParallax/TextParallax";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";


export default function ProductCards() {
    return (
        <main className="blueBackground">
            <Head title="Turismo Regenrativo" />
            {/* <NavBar scrollEffect="true" /> */}
            <HeroExperiences />

            <About />

            <TextParallax />

            <AdoptProcess />

            <Footer />

        </main>
    );
}
