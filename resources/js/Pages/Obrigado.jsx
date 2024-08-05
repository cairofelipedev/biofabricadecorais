import Footer from "@/Components/Home/Footer/Footer";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";

export default function Obrigado() {
    return (
        <>
            <Head title="Obrigado" />
            <NavBar />
            <div className="pt-40 max-w-screen-xl mx-auto">
                <h1 className="text-bfcblue text-xl text-center font-bold">Obrigado pela compra! A Biofábrica e toda sua equipe agradece por fazer parte de nossa história</h1>
            </div>
            <Footer />
        </>
    );
}
