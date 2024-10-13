import Footer from "@/Components/Home/Footer/Footer";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";
import Inner from "@/Components/Inner/Inner";
import FormArea from "@/Components/Contact/formArea/FormArea";
import Faq from "@/Components/Contact/faq/Faq";


export default function Contact() {
    return (
        <Inner key={'home'}>
            <Head title="Contato" />
            <NavBar />
            <FormArea />
            <Faq />
            <Footer />
        </Inner>
    );
}
