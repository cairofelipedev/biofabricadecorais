// Components

import Footer from "@/Components/Home/Footer/Footer";
import Hero from "@/Components/Loja/Hero/Hero";
import ProductCards from "@/Components/Loja/ProductCards/ProductCards";
import NavBar from "@/Components/NavBar/NavBar";
import { Head } from "@inertiajs/react";


export default function Shop() {
    return (
        <>

            <Head title="Loja BFC" />
            <NavBar scrollEffect="true" />
            <Hero />
            <ProductCards />
            <Footer />
        </>
    )
}