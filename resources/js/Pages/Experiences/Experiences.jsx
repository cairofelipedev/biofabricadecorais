import Footer from "@/Components/AdoptCoral/Footer/Footer";
import About from "@/Components/Experiences/About/About";
import HeroExperiences from "@/Components/Experiences/Hero/Hero";
import AdoptProcess from "@/Components/Experiences/AdoptProcess/AdoptProcess";
import TextParallax from "@/Components/Experiences/TextParallax/TextParallax";


export default function ProductCards() {
    return (
        <main className="blueBackground">
            <HeroExperiences />

            <About />

            <TextParallax />

            <AdoptProcess />

            <Footer />
        
        </main>
    );
}
