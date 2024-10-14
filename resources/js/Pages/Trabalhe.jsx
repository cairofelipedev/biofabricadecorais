import Footer from "@/Components/Home/Footer/Footer";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";
import Workjs from "@/Components/Work";


export default function Work() {
    return (
        <>
            <Head title="Trabalhe Conosco" />
            <NavBar />
            <Workjs />
            <Footer />
        </>
    );
}
