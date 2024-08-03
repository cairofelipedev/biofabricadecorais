import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import style from './ProductCards.module.scss';

export default function ResultCards() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`/api/produtos/loja`)
            .then(response => {
                setProducts(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("There was an error fetching the products!", error);
                setLoading(false);
            });
    }, []);

    return (
        <section className="grid grid-cols-3 px-10 gap-4">
            <div>
                <Filters />
            </div>
            <div className="col-span-2">
                <ProductCards products={products} loading={loading} />
            </div>
        </section>
    );
}

// Filters
export function Filters() {
    return (
        <aside className={style.filtersContainer}>
            {/* Conteúdo dos filtros */}
        </aside>
    );
}

// Grid Cards
export function ProductCards({ products, loading }) {
    return (
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {loading ? (
                Array(8).fill(0).map((_, index) => (
                    <SkeletonCard key={index} />
                ))
            ) : (
                products.map((product) => (
                    <Card
                        key={product.id}
                        id={product.id}
                        name={product.name}
                        price={product.value}
                        image={product.img}
                    />
                ))
            )}
        </section>
    );
}

// Skeleton Card
export function SkeletonCard() {
    return (
        <>
            {Array(4).fill().map((_, index) => (
                <div key={index} className="bg-white shadow-sm rounded-lg p-4">
                    <Skeleton height={288} className="mb-4" />
                    <Skeleton height={24} width="80%" className="mb-2" />
                    <Skeleton height={16} width="60%" className="mb-4" />
                    <Skeleton height={32} width="100px" className="mb-4" />
                    <Skeleton height={16} width="50%" />
                </div>
            ))}
        </>
    );
}

// Card
export function Card({ name, price, id, image }) {
    return (
        <article className={style.card}>
            <img className="rounded-xl w-full object-cover h-96" src={`/uploads/${image}`} />
            <h1 className={style.nameProduct}>{name}</h1>
            <div className={style.buyArea}>
                <div className={style.priceArea}>
                    <h2 className={style.price}>R$ {price}</h2>
                </div>
                <a className={style.buyButton} href={`/loja/produto/${id}`}>Comprar</a>
            </div>
        </article>
    );
}
