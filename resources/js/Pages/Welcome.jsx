import NavBar from "@/Components/NavBar/NavBar";
import About from "@/Components/Home/About/About";
import ProductCards from "@/Components/Home/ProductCards/ProductCards";
import Products from "@/Components/Home/Products/Products";
import Cases from "@/Components/Home/Cases/Cases";
import Footer from "@/Components/Home/Footer/Footer";
import Hero from "@/Components/Home/Hero/Hero";
import Parcerias from "@/Pages/Parcerias/Parcerias";
import Experiences from "@/Pages/Experiences/Experiences";
import Parceiros from "@/Components/Home/Parceiros/Parceiros";

export default function Home() {
    return (
        <>
            <Hero />
            <About />
            {/* <ProductCards /> */}
            <Products />
            <Cases />
            <Parceiros />
            {/* <Parcerias /> */}
            {/* <Experiences /> */}
            <Footer />
        </>
    );
}
