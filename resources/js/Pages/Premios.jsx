import Footer from "@/Components/Home/Footer/Footer";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";
import Inner from "@/Components/Inner/Inner";
import Premios from "@/Components/Home/Premios/Premios";


export default function Contact() {
    return (
        <Inner key={'home'}>
            <Head title="Projetos" />
            <NavBar />
            <Premios onePage={true}/>
            <Footer />
        </Inner>
    );
}
