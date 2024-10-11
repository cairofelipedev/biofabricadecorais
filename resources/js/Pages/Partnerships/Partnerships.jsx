import Parceiros from '@/Components/About/Parceiros/Parceiros';
import Footer from "@/Components/Home/Footer/Footer";
import NavBar from "@/Components/NavBar/NavBar";
export default function Partnerships() {

    return (
        <>
            <NavBar />
            <Parceiros onePage={true}/>
            <Footer />
        </>

    );
}

