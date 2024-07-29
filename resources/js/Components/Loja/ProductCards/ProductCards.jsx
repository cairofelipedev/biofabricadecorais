import React, { useState, useEffect } from 'react';
import axios from 'axios';
import style from './ProductCards.module.scss';

export default function ResultCards() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:8000/api/produtos/loja')
            .then(response => {
                setProducts(response.data);
            })
            .catch(error => {
                console.error("There was an error fetching the products!", error);
            });
    }, []);

    return (
        <section className={style.container}>
            <Filters />
            <ProductCards products={products} />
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
export function ProductCards({ products }) {
    return (
        <section className={style.containerCards}>
            {products.map((product) => (
                <Card
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    price={product.value}
                />
            ))}
        </section>
    );
}

// Card
export function Card({ name, price, id }) {
    return (
        <article className={style.card}>
            <h1 className={style.nameProduct}>{name}</h1>

            <div className={style.buyArea}>
                {/* Price Area */}
                <div className={style.priceArea}>
                    <h2 className={style.price}>R$ {price}</h2>
                </div>

                {/* Buy Button */}
                <a className={style.buyButton} href={`/loja/produto/${id}`}>Comprar</a>
            </div>
        </article>
    );
}
