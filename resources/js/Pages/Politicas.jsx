import Footer from "@/Components/Home/Footer/Footer";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";
import Policies from "@/Components/Policies";


export default function Work() {
    return (
        <>
            <Head title="Trabalhe Conosco" />
            <NavBar />
            <Policies />
            <Footer />
        </>
    );
}
