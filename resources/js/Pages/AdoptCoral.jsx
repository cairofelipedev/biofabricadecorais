
import About from "@/Components/AdoptCoral/About/About";
import AdoptProcess from "@/Components/AdoptCoral/AdoptProcess/AdoptProcess";
import AreaCards from "@/Components/AdoptCoral/AreaCards/AreaCards";
import Footer from "@/Components/AdoptCoral/Footer/Footer";
import Hero from "@/Components/AdoptCoral/Hero/Hero";
import TextParallax from "@/Components/Home/TextParallax/TextParallax";
import Inner from "@/Components/Inner/Inner";
import NavBar from "@/Components/NavBar/NavBar";
import { Head } from "@inertiajs/react";

export default function AdoptCoral() {
    return (
        <Inner key={'AdoptCoral'} blueBackgorund={true}>
            <Head title="Adote Um Coral" />
            {/* <NavBar scrollEffect="true" /> */}
            <Hero />

            <About />

            <AreaCards />

            <AdoptProcess />

            <Footer />
        </Inner>


    );
}