import Footer from "@/Components/Home/Footer/Footer";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";
import AgendasPolices from "@/Components/AgendasPolices";


export default function Work() {
    return (
        <>
            <Head title="Trabalhe Conosco" />
            <NavBar />
            <AgendasPolices />
            <Footer />
        </>
    );
}
