import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";
import Footer from "@/Components/Home/Footer/Footer";
import Inner from "@/Components/Inner/Inner";
import BfcYou from '@/Components/BfcYou/BfcYou';


export default function Contact() {
    return (
        <Inner key={'Projetos'}>
            <Head title="Projetos" />
            <NavBar />
            <BfcYou />
            <Footer />
        </Inner>
    );
}
