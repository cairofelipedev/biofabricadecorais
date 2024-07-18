import NavBar from "@/Components/NavBar/NavBar";
import About from "@/Components/Home/About/About";
import ProductCards from "@/Components/Home/ProductCards/ProductCards";
import Products from "@/Components/Home/Products/Products";
import Cases from "@/Components/Home/Cases/Cases";
import CarroselDepoimentos from "@/Components/Home/carroselDepoimentos/CarroselDepoimentos";
import Rodape from "@/Components/Home/Rodape/Rodape";
import Footer from "@/Components/Home/Footer/Footer";
import Hero from "@/Components/Home/Hero/Hero";

export default function Home() {
    return (
        <>
            {/* <NavBar scrollEffect={true} /> */}
            <Hero />
            <About />
            <ProductCards />
            <Products />
            <Cases />
            {/* <CarroselDepoimentos /> */}
            {/* <Rodape /> */}
            <Footer />
        </>
    );
}
