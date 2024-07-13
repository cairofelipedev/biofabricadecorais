import style from './ProductCards.module.css'

export function Card({img, alt, title, bgColor, iconColor}) {
    return (
        <a href='/produto/creme-de-ninho' className={`${style.cardProduct} ${bgColor}`}>
            {/* Title */}
            <h1 className='font-criteria'>{title}</h1>
            
            {/* Button */}
            <button className={style.button}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_206_140)">
                    <path d="M15.8476 6.36441C15.8476 5.81198 15.399 5.36341 14.8466 5.36341L7.77552 5.36341C7.22309 5.36341 6.77452 5.81198 6.77452 6.36441C6.77452 6.91684 7.22309 7.36541 7.77552 7.36541L12.4358 7.3632L5.65641 14.1426C5.26529 14.5337 5.26529 15.1657 5.65641 15.5568C6.04753 15.9479 6.6795 15.9479 7.07062 15.5568L13.8478 8.77962L13.85 13.4355C13.85 13.9879 14.2986 14.4365 14.851 14.4365C15.4034 14.4365 15.852 13.9879 15.852 13.4355L15.852 6.36441H15.8476Z" fill={`${iconColor}`}/>
                    </g>
                    <defs>
                    <clipPath id="clip0_206_140">
                    <rect width="14" height="16" fill="white" transform="translate(0 9.90039) rotate(-45)"/>
                    </clipPath>
                    </defs>
                </svg>
            </button>

            {/* Image */}
            <img src={img} alt={alt} />
            
            {/* Blur */}
            <div className={style.blur}></div>
        </a>
    )
}

export default function ProdctCards() {
    return (
        <section className={`${style.container} max-w-7xl mx-auto`}>
            <Card
                title={'Açaí Tradicional'}
                img={'/images/acai1.png'}
                alt={'Açai Tradicional'}
                bgColor={'bg-[#FF5F4D]'}
                iconColor={'#FF5F4D'}
            />
            <Card
                title={'Linha de Cremes'}
                img={'/images/acai2.png'}
                alt={'Açai Tradicional'}
                bgColor={'bg-[#FE5269]'}
                iconColor={'#FE5269'}
            />
            <Card
                title={'Linha de Paletas'}
                img={'/images/acai3.png'}
                alt={'Açai Tradicional'}
                bgColor={'bg-[#00CBD1]'}
                iconColor={'#00CBD1'}
            />
            <Card
                title={'Linha de Paletas'}
                img={'/images/paleta3.png'}
                alt={'Açai Tradicional'}
                bgColor={'bg-[#7F5CE6]'}
                iconColor={'#7F5CE6'}
            />
        </section>
    )
}