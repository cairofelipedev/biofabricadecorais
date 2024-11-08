import Footer from "@/Components/Home/Footer/Footer";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";
import Inner from "@/Components/Inner/Inner";
import Educa from '@/Components/Educa/Educa';
import Comunication from "@/Components/Educa/Importantion/Importantion";
import Parceiros from "@/Components/About/Parceiros/Parceiros";


export default function Contact() {
    return (
        <Inner key={'Projetos'}>
            <Head title="Projetos" />
            <NavBar />
            <Educa />
            <Comunication />
            <Parceiros />
            <Footer />
        </Inner>
    );
}
