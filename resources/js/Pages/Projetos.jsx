import Footer from "@/Components/Home/Footer/Footer";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";
import Inner from "@/Components/Inner/Inner";
import SectionServicos from '@/Components/About/SectionServicos/SectionServicos';


export default function Contact() {
    return (
        <Inner key={'Projetos'}>
            <Head title="Projetos" />
            <NavBar />
            <SectionServicos onePage={true}/>
            <Footer />
        </Inner>
    );
}
