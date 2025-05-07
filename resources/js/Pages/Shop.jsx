import Footer from "@/Components/Home/Footer/Footer";
import Banners from "@/Components/Banners";
import ProductCards from "@/Components/Loja/ProductCards/ProductCards";
import NavBar from "@/Components/NavBar/NavBar";
import { Head } from "@inertiajs/react";


export default function Shop() {
    return (
        <>
            <Head title="Loja BFC" />
            <NavBar />
            <Banners page="LOJA" />
            <ProductCards />
            <Footer />
        </>
    )
}