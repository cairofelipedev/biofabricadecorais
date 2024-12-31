import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import style from './ProductCards.module.scss';

export default function ResultCards() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`/api/produtos/`)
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
        <section className={style.container}>
            <Filters />
            <ProductCards products={products} loading={loading} />
        </section>
    );
}

// Filters
export function Filters() {
    return (
        <aside className={style.filtersContainer}>
            {/* Conteúdo dos filtros */}
            <img src="https://coralgardeners.org/cdn/shop/files/RBRNCG-0766.jpg?v=1670835919&width=1000" alt="" />
            <div className={style.textFilter}>
                <h2>Ajude o nossa causa consumindo os produtos BFC</h2>
                <a href="">
                    Ver todos
                    <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff"/>
                    </svg>
                </a>
            </div>
        </aside>
    );
}

// Grid Cards
export function ProductCards({ products, loading }) {
    return (
        <section className={style.containerCards}>
            {loading ? (
                Array(8).fill(0).map((_, index) => (
                    <SkeletonCard key={index} />
                ))
            ) : (
                products.map((product) => (
                    <Card
                        key={product.id}
                        slug={product.slug}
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
export function Card({ name, price, slug, image }) {
    return (
        <article className={style.card}>
            <div className={style.imageArea}>
                <img src={`/uploads/${image}`} />
            </div>
            <h1 className={style.nameProduct}>{name}</h1>
            <div className={style.buyArea}>
                <div className={style.priceArea}>
                    <h2 className={style.price}>R$ {price}</h2>
                </div>
                <a className={style.buyButton} href={`/loja/produto/${slug}`}>
                    Comprar
                    <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff"/>
                    </svg>
                </a>
            </div>
        </article>
    );
}
