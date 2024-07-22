import style from './ProductCards.module.scss'

export default function ResultCards() {
    return (
        <section className={style.container}>
            <Filters />
            <ProductCards />
        </section>
    )
}

// Filters
export function Filters() {
    return (
        <aside className={style.filtersContainer}>
            
        </aside>
    )
}

const data = [
    {   
        image: 'https://coralgardeners.org/cdn/shop/files/CG_22_09_15_MERCH-CG-E-COMMERCE_RBRN_1494.jpg?v=1670180612&width=1000',
        nameProduct: 'Camiseta Jordan Flight Masculina',
        promo: '15%',
        descountPrice: '219,00',
        price: '120,00'
    },
    {
        image: 'https://coralgardeners.org/cdn/shop/files/CG_21_07_21_REEF_OS_KD_1477_8942170f-5560-4e3a-b938-52539834f50d.jpg?v=1670180620&width=1000',
        nameProduct: 'Jordan 1 Masculino',
        promo: '5%',
        descountPrice: '209,00',
        price: '20,00'
    },
    {
        image: 'https://coralgardeners.org/cdn/shop/files/Coral-Gardeners_Coral-Adoption.jpg?v=1670180600&width=1000',
        nameProduct: 'Laminie Yamal',
        promo: '26%',
        descountPrice: '219,00',
        price: '120,00'
    },


    {   
        image: 'https://coralgardeners.org/cdn/shop/files/CG_22_09_15_MERCH-CG-E-COMMERCE_RBRN_1494.jpg?v=1670180612&width=1000',
        nameProduct: 'Camiseta Jordan Flight Masculina',
        promo: '15%',
        descountPrice: '219,00',
        price: '120,00'
    },
    {
        image: 'https://coralgardeners.org/cdn/shop/files/CG_21_07_21_REEF_OS_KD_1477_8942170f-5560-4e3a-b938-52539834f50d.jpg?v=1670180620&width=1000',
        nameProduct: 'Jordan 1 Masculino',
        promo: '5%',
        descountPrice: '209,00',
        price: '20,00'
    },
    {
        image: 'https://coralgardeners.org/cdn/shop/files/Coral-Gardeners_Coral-Adoption.jpg?v=1670180600&width=1000',
        nameProduct: 'Laminie Yamal',
        promo: '26%',
        descountPrice: '219,00',
        price: '120,00'
    },


    {   
        image: 'https://coralgardeners.org/cdn/shop/files/CG_22_09_15_MERCH-CG-E-COMMERCE_RBRN_1494.jpg?v=1670180612&width=1000',
        nameProduct: 'Camiseta Jordan Flight Masculina',
        promo: '15%',
        descountPrice: '219,00',
        price: '120,00'
    },
    {
        image: 'https://coralgardeners.org/cdn/shop/files/CG_21_07_21_REEF_OS_KD_1477_8942170f-5560-4e3a-b938-52539834f50d.jpg?v=1670180620&width=1000',
        nameProduct: 'Jordan 1 Masculino',
        promo: '5%',
        descountPrice: '209,00',
        price: '20,00'
    },
    {
        image: 'https://coralgardeners.org/cdn/shop/files/Coral-Gardeners_Coral-Adoption.jpg?v=1670180600&width=1000',
        nameProduct: 'Laminie Yamal',
        promo: '26%',
        descountPrice: '219,00',
        price: '120,00'
    },
]

// Grid Cards
export function ProductCards() {
    return (
        <section className={style.containerCards}>
            {
                data.map(function(product) {
                    return (
                        <Card 
                            name={product.nameProduct}
                            promo={product.promo}
                            price={product.price}
                            discount={product.descountPrice}
                            image={product.image}
                        />
                    )
                })
            }
        </section>
    )
}

// Card
export function Card({image, name, promo, price, discount }) {
    return (
        <article className={style.card}>
            <div className={style.imageArea}>
                <img src={image} alt="Image Product" />
                <div className={style.discount}>{promo}</div>
            </div>

            <h1 className={style.nameProduct}>{name}</h1>

            <div className={style.buyArea}>
            {/* Price Area */}
            <div className={style.priceArea}>
                <span className={style.discount}>R$ {discount}</span>
                <h2 className={style.price}>R$ {price}</h2>
            </div>

            {/* Buy Button */}
            <a className={style.buyButton} href="">Comprar</a>
            </div>
        </article>
    )
}