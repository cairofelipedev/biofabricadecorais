import Footer from "@/Components/Home/Footer/Footer";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";
import Inner from "@/Components/Inner/Inner";
import FormArea from "@/Components/Contact/formArea/FormArea";


export default function Contact() {
    return (
        <Inner key={'home'}>
            <Head title="Página Inicial" />
            <NavBar />
            <FormArea />
            <Footer />
        </Inner>
    );
}
