import React, { useState } from 'react';
import Footer from "@/Components/Home/Footer/Footer";
import HeroProduct from "@/Components/Loja/Product/HeroProduct";
import NavBar from "@/Components/NavBar/NavBar";
import { Head } from "@inertiajs/react";

export default function Product() {
    const [productName, setProductName] = useState('');
    return (
        <>
            <Head title={productName ? productName : 'Produtos'} />
             <NavBar scrollEffect={false} />
            <HeroProduct setProductName={setProductName} />
            <Footer />
        </>
    );
}
