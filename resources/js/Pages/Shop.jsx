// Components

import Footer from "@/Components/Home/Footer/Footer";
import Hero from "@/Components/Loja/Hero/Hero";
import ProductCards from "@/Components/Loja/ProductCards/ProductCards";
import { Head } from "@inertiajs/react";


export default function Shop() {
    return (
        <>

            <Head title="Loja BFC" />
            <Hero />

            <ProductCards />

            <Footer />
        </>
    )
}