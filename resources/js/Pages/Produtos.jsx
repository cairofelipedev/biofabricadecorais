import Footer from "@/Components/Home/Footer/Footer";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";
import Products from "@/Components/Products";


export default function Work() {
    return (
        <>
            <Head title="Trabalhe Conosco" />
            <NavBar />
            <Products />
            <Footer />
        </>
    );
}
