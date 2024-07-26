import NavBar from "@/Components/NavBar/NavBar";
import About from "@/Components/Home/About/About";
import ProductCards from "@/Components/Home/ProductCards/ProductCards";
import Products from "@/Components/Home/Products/Products";
import Cases from "@/Components/Home/Cases/Cases";
import Footer from "@/Components/Home/Footer/Footer";
import Hero from "@/Components/Home/Hero/Hero";
import CarroucelPartnerships from "@/Components/Home/CarroucelPartnerships/CarroucelPartnerships";

export default function Home() {
    return (
        <>
            <Hero />
            <About />
            <ProductCards />
            <Products />
            <Cases />
            <CarroucelPartnerships />
            <Footer />
        </>
    );
}
