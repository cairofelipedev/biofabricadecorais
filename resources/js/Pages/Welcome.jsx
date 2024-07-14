import { Link, Head } from '@inertiajs/react';
import About from "@/Components/Home/About/About";
import ProductCards from "@/Components/Home/ProductCards/ProductCards";
import Products from "@/Components/Home/Products/Products";
import Cases from "@/Components/Home/Cases/Cases";
import Rodape from "@/Components/Home/Rodape/Rodape";
import Footer from "@/Components/Home/Footer/Footer";

export default function Home() {
    return (
        <>
            {/* <NavBar scrollEffect={true} /> */}
            <About />
            <ProductCards />
            <Products />
            <Cases />
            <Rodape />
            <Footer />
        </>
    );
}
