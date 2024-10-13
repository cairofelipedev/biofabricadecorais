import Parceiros from "@/Components/About/Parceiros/Parceiros";
import Comunication from "@/Components/Home/Comunication/Comunication";
import Footer from "@/Components/Home/Footer/Footer";
import NavBar from "@/Components/NavBar/NavBar";

export default function Product() {

    return (
        <>
            <NavBar />
            <Comunication onePage={true}/>
            <Footer />
        </>
    );
}
