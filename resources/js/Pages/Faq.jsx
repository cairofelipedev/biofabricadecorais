import Footer from "@/Components/Home/Footer/Footer";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";
import Faq from "@/Components/Contact/faq/Faq";


export default function Contact() {
    return (
        
        <>
            <Head title="Contato" />
            <NavBar />
            <Faq />
            <Footer />
        </>            
    );
}