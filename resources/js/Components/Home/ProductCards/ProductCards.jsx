import style from './ProductCards.module.scss';

export function Card({ img, alt, title, description, iconColor }) {
    return (
        <div className={`${style.cardProduct}`}>
            {/* Image Area */}
            <div className={style.imageArea}>
                <img src={img} alt={alt} />
            </div>

            {/* Info Area */}
            <div className={style.infoArea}>
                {/* Title */}
                <h3 className={style.title}>{title}</h3>
                {/* Description */}
                <p className={style.description}>{description}</p>
                {/* Buttons Area*/}
                <div className={style.buttonsArea}>
                    <button className={style.callToAction}>
                        Adote um Coral
                        <svg width="22" height="44" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15.8476 6.36441C15.8476 5.81198 15.399 5.36341 14.8466 5.36341L7.77552 5.36341C7.22309 5.36341 6.77452 5.81198 6.77452 6.36441C6.77452 6.91684 7.22309 7.36541 7.77552 7.36541L12.4358 7.3632L5.65641 14.1426C5.26529 14.5337 5.26529 15.1657 5.65641 15.5568C6.04753 15.9479 6.6795 15.9479 7.07062 15.5568L13.8478 8.77962L13.85 13.4355C13.85 13.9879 14.2986 14.4365 14.851 14.4365C15.4034 14.4365 15.852 13.9879 15.852 13.4355L15.852 6.36441H15.8476Z" fill='#fff' />
                        </svg>
                    </button>
                    
                    <button class={style.plusButton} type="button">
                        <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white"/>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}


export default function ProductCards() {
    return (
        <section className={style.container}>
            {/* Title Area */}
            <div className={style.titleArea}>
                <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_148_29)">
                    <path d="M3.75 16.25H5" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M25 16.25H26.25" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M7 8.25L7.875 9.125" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M23 8.25L22.125 9.125" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M10 16.25C10 14.9239 10.5268 13.6521 11.4645 12.7145C12.4021 11.7768 13.6739 11.25 15 11.25C16.3261 11.25 17.5979 11.7768 18.5355 12.7145C19.4732 13.6521 20 14.9239 20 16.25" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M3.75 21.25H26.25" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M8.75 25H15" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M20 25H21.25" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M15 6.25V5" stroke="#0049C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </g>
                    <defs>
                    <clipPath id="clip0_148_29">
                    <rect width="30" height="30" fill="white"/>
                    </clipPath>
                    </defs>
                </svg>
                <h1 className={style.titleSection}>Ajudamos o ecossistema<br />em várias frentes</h1>
            </div>

            <div className={`${style.contai} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`}>
                <Card
                    title={'Adote um Coral'}
                    img={'./foto01.png'} // Exemplo de URL da imagem
                    alt={'Imagem de coral'} // Texto alternativo da imagem
                    description={'Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade.'}
                />
                <Card
                    title={'Adote um Coral'}
                    img={'https://coralgardeners.org/cdn/shop/files/CG_22_09_15_MERCH-CG-E-COMMERCE_RBRN_1494.jpg?v=1670180612&width=1000'} // Exemplo de URL da imagem
                    alt={'Imagem de coral'} // Texto alternativo da imagem
                    description={'Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade.'}
                />
                <Card
                    title={'Adote um Coral'}
                    img={'https://coralgardeners.org/cdn/shop/files/CG_21_07_21_REEF_OS_KD_1477_8942170f-5560-4e3a-b938-52539834f50d.jpg?v=1670180620&width=1000'} // Exemplo de URL da imagem
                    alt={'Imagem de coral'} // Texto alternativo da imagem
                    description={'Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade.'}
                />
                <Card
                    title={'Adote um Coral'}
                    img={'./foto01.png'} // Exemplo de URL da imagem
                    alt={'Imagem de coral'} // Texto alternativo da imagem
                    description={'Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade.'}
                />
                <Card
                    title={'Adote um Coral'}
                    img={'https://coralgardeners.org/cdn/shop/files/CG_22_09_15_MERCH-CG-E-COMMERCE_RBRN_1494.jpg?v=1670180612&width=1000'} // Exemplo de URL da imagem
                    alt={'Imagem de coral'} // Texto alternativo da imagem
                    description={'Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade.'}
                />
                <Card
                    title={'Adote um Coral'}
                    img={'https://coralgardeners.org/cdn/shop/files/CG_21_07_21_REEF_OS_KD_1477_8942170f-5560-4e3a-b938-52539834f50d.jpg?v=1670180620&width=1000'} // Exemplo de URL da imagem
                    alt={'Imagem de coral'} // Texto alternativo da imagem
                    description={'Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade.'}
                />
            </div>
        </section>
    );
}
