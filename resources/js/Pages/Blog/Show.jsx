import Footer from "@/Components/Home/Footer/Footer";
import { Head } from "@inertiajs/react";
import NavBar from "@/Components/NavBar/NavBar";
import BlogPost from '@/Components/Blog/BlogPost';

export default function Welcome() {
    return (
        <>
            <Head />
            <NavBar />
            <BlogPost />
            <Footer />
        </>
    );
}
