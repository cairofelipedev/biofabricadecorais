import About from "@/Components/Home/About/About";
import ProductCards from "@/Components/Home/ProductCards/ProductCards";
import Products from "@/Components/Home/Products/Products";
import Cases from "@/Components/Home/Cases/Cases";
import Footer from "@/Components/Home/Footer/Footer";
import Hero from "@/Components/Home/Hero/Hero";
import CarroucelPartnerships from "@/Components/Home/CarroucelPartnerships/CarroucelPartnerships";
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
            {/* <CarroucelPartnerships /> */}
            <Footer />
        </>
    );
}
