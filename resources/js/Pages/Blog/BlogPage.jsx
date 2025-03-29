import Footer from "@/Components/Home/Footer/Footer";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";
import BlogList from "./BlogList";


export default function Work() {
    return (
        <>
            <Head title="Blog" />
            <NavBar />
            <div className="pt-20 px-20">
                <BlogList />
            </div>
            <Footer />
        </>
    );
}
