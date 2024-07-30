
import About from "@/Components/AdoptCoral/About/About";
import AdoptProcess from "@/Components/AdoptCoral/AdoptProcess/AdoptProcess";
import Footer from "@/Components/AdoptCoral/Footer/Footer";
import Hero from "@/Components/AdoptCoral/Hero/Hero";
import TextParallax from "@/Components/Home/TextParallax/TextParallax";

export default function AdoptCoral() {
    return (
        <main className="blueBackground">
            <Hero />

            <About />

            <AdoptProcess />

            <Footer />
        </main>
        
    );
}