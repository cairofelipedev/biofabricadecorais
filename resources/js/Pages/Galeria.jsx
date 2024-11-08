import ContainerImages from "@/Components/Galeria/ContainerImages/ContaienrImages";
import HeroExperiences from "@/Components/Galeria/Hero/Hero";
import Footer from "@/Components/Home/Footer/Footer";
import NavBar from "@/Components/NavBar/NavBar";

export default function Galeria() {
    return (
        <>
            <NavBar scrollEffect={true} />

            <HeroExperiences />

            <ContainerImages />

            <Footer />
        </>
    )
}