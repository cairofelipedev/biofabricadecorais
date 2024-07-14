import style from './ProductCards.module.css';

export function Card({ img, alt, title, description, iconColor }) {
    return (
        <div className={`${style.cardProduct}`}>
            <div className='lg:grid grid-cols'>
                <div className="relative flex flex-col shadow-md rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 max-w-sm">
                    <div className="h-auto overflow-hidden">
                        <div className="h-44 overflow-hidden relative">
                            <img src={img} alt={alt} className="w-full h-full object-cover" />
                        </div>
                    </div>
                    <div className="bg-white py-4 px-3">
                        <h3 className="text-2xl mb-2 font-medium">{title}</h3>
                        <p className='py-4'>{description}</p>
                        <div className="flex items-center gap-5">
                            <button className={style.button}>
                                <p className='text-white'>Adote um Coral</p>
                                <svg width="22" height="44" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M15.8476 6.36441C15.8476 5.81198 15.399 5.36341 14.8466 5.36341L7.77552 5.36341C7.22309 5.36341 6.77452 5.81198 6.77452 6.36441C6.77452 6.91684 7.22309 7.36541 7.77552 7.36541L12.4358 7.3632L5.65641 14.1426C5.26529 14.5337 5.26529 15.1657 5.65641 15.5568C6.04753 15.9479 6.6795 15.9479 7.07062 15.5568L13.8478 8.77962L13.85 13.4355C13.85 13.9879 14.2986 14.4365 14.851 14.4365C15.4034 14.4365 15.852 13.9879 15.852 13.4355L15.852 6.36441H15.8476Z" fill={iconColor} />
                                </svg>
                            </button>
                            
                            <button
                                class="middle none relative h-10 max-h-[40px] w-10 max-w-[40px] bg-black text-center font-sans text-xs font-medium uppercase text-white shadow-md transition-all hover:shadow-lg focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none rounded-full"
                                type="button"
                                data-ripple-light="true"
                            >
                                <span class="top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 transform text-white">
                                <p className="bp bp-plus text-lg text-white relative">+</p>
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}


export default function ProductCards() {
    return (
        <section className="lg:py-16 lg:px-28 py-10 px-5">
            <div className="container mx-auto text-center mb-10">
                <h1 className="text-4xl mb-6">Ajudamos o ecossistema<br />em várias frentes</h1>
            </div>
            <div className={`${style.container} max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`}>
                <Card
                    title={'Adote um Coral'}
                    img={'./foto01.png'} // Exemplo de URL da imagem
                    alt={'Imagem de coral'} // Texto alternativo da imagem
                    description={'Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade.'}
                    iconColor={'#FFFFFF'}
                />
                <Card
                    title={'Adote um Coral'}
                    img={'./foto01.png'} // Exemplo de URL da imagem
                    alt={'Imagem de coral'} // Texto alternativo da imagem
                    description={'Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade.'}
                    iconColor={'#FFFFFF'}
                />
                <Card
                    title={'Adote um Coral'}
                    img={'./foto01.png'} // Exemplo de URL da imagem
                    alt={'Imagem de coral'} // Texto alternativo da imagem
                    description={'Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade.'}
                    iconColor={'#FFFFFF'}
                />
                <Card
                    title={'Adote um Coral'}
                    img={'./foto01.png'} // Exemplo de URL da imagem
                    alt={'Imagem de coral'} // Texto alternativo da imagem
                    description={'Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade.'}
                    iconColor={'#FFFFFF'}
                />
                <Card
                    title={'Adote um Coral'}
                    img={'./foto01.png'} // Exemplo de URL da imagem
                    alt={'Imagem de coral'} // Texto alternativo da imagem
                    description={'Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade.'}
                    iconColor={'#FFFFFF'}
                />
                <Card
                    title={'Adote um Coral'}
                    img={'./foto01.png'} // Exemplo de URL da imagem
                    alt={'Imagem de coral'} // Texto alternativo da imagem
                    description={'Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade.'}
                    iconColor={'#FFFFFF'}
                />
            </div>
        </section>
    );
}
