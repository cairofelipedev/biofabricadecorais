import { BsArrowRightShort } from "react-icons/bs";
import style from './CarroselDepoimentos.module.scss'

export function CardCarrosel({ cidade, localização, img, alt }) {
    return (
        <article className={style.card}>
            <img src={img} alt={alt} />
            <div className={style.areaInformation}>
                <h1 className='font-versus-semibold'>{cidade}</h1>
                <div className={style.areaSpans}>
                    <span>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_404_103)">
                                <path d="M4 8V6C4 5.46957 4.21071 4.96086 4.58579 4.58579C4.96086 4.21071 5.46957 4 6 4H8" stroke="#008bfd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M4 16V18C4 18.5304 4.21071 19.0391 4.58579 19.4142C4.96086 19.7893 5.46957 20 6 20H8" stroke="#008bfd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M16 4H18C18.5304 4 19.0391 4.21071 19.4142 4.58579C19.7893 4.96086 20 5.46957 20 6V8" stroke="#008bfd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M16 20H18C18.5304 20 19.0391 19.7893 19.4142 19.4142C19.7893 19.0391 20 18.5304 20 18V16" stroke="#008bfd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M12 11V11.01" stroke="#008bfd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M12 18L8.5 13C8.16307 12.391 7.99085 11.7047 8.00037 11.0088C8.00989 10.3129 8.20082 9.63149 8.55428 9.03197C8.90774 8.43245 9.41151 7.93552 10.0158 7.59029C10.6201 7.24506 11.304 7.06348 12 7.06348C12.696 7.06348 13.3799 7.24506 13.9842 7.59029C14.5885 7.93552 15.0923 8.43245 15.4457 9.03197C15.7992 9.63149 15.9901 10.3129 15.9996 11.0088C16.0091 11.7047 15.8369 12.391 15.5 13L12 18Z" stroke="#008bfd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                            </g>
                            <defs>
                                <clipPath id="clip0_404_103">
                                    <rect width="24" height="24" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>

                        {localização}
                    </span>
                </div>
            </div>
        </article>
    )
}

export default function CarroselDepoimentos() {
    return (
        <section className={style.container}>
            <div className='grid grid-cols-2 gap-16 text-center py-8'>
                <h1 className='text-black text-3xl'>Nossa loja</h1>
                <div className='flex justify-center items-center'>
                    <p className="px-4 text-md">Ver loja completa </p>
                    <button
                        class="middle none relative h-10 max-h-[40px] w-10 max-w-[40px] bg-gray-300 text-center font-sans text-xs font-medium uppercase text-white shadow-md transition-all hover:shadow-lg focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none rounded-full flex items-center justify-center"
                        type="button"
                        data-ripple-light="true"
                    >
                        <span>
                            <BsArrowRightShort size={28} className='text-black text-center' />
                        </span>
                    </button></div>
            </div>

            {/* Roll Container */}
            <div className={style.rollContainer}>
                {/* Slide Container */}
                <div className={style.SlideContainer}>
                    <CardCarrosel
                        cidade={'Juazeiro'}
                        localização={'R. Sete de Setembro - Vermelha'}
                        img={'./foto01.png'}
                        alt={'Imagem'}
                    />
                    <CardCarrosel
                        cidade={'Batalha'}
                        localização={'R. Sete de Setembro - Vermelha'}
                        img={'./foto02.png'}
                        alt={'Imagem'}
                    />
                    <CardCarrosel
                        cidade={'São Luís'}
                        localização={'R. Sete de Setembro - Vermelha'}
                        img={'./foto03.png'}
                        alt={'Imagem'}
                    />
                    <CardCarrosel
                        cidade={'João Pessoa'}
                        localização={'R. Sete de Setembro - Vermelha'}
                        img={'./foto04.png'}
                        alt={'Imagem'}
                    />
                    <CardCarrosel
                        cidade={'Teresina'}
                        localização={'R. Sete de Setembro - Vermelha'}
                        img={'./foto01.png'}
                        alt={'Imagem'}
                    />
                    <CardCarrosel
                        cidade={'Juazeiro'}
                        localização={'R. Sete de Setembro - Vermelha'}
                        img={'./foto02.png'}
                        alt={'Imagem'}
                    />



                    <CardCarrosel
                        cidade={'Juazeiro'}
                        localização={'R. Sete de Setembro - Vermelha'}
                        img={'./foto01.png'}
                        alt={'Imagem'}
                    />
                    <CardCarrosel
                        cidade={'Batalha'}
                        localização={'R. Sete de Setembro - Vermelha'}
                        img={'./foto02.png'}
                        alt={'Imagem'}
                    />
                    <CardCarrosel
                        cidade={'São Luís'}
                        localização={'R. Sete de Setembro - Vermelha'}
                        img={'./foto03.png'}
                        alt={'Imagem'}
                    />
                    <CardCarrosel
                        cidade={'João Pessoa'}
                        localização={'R. Sete de Setembro - Vermelha'}
                        img={'./foto04.png'}
                        alt={'Imagem'}
                    />
                    <CardCarrosel
                        cidade={'Teresina'}
                        localização={'R. Sete de Setembro - Vermelha'}
                        img={'./foto01.png'}
                        alt={'Imagem'}
                    />
                    <CardCarrosel
                        cidade={'Juazeiro'}
                        localização={'R. Sete de Setembro - Vermelha'}
                        img={'./foto02.png'}
                        alt={'Imagem'}
                    />

                </div>
            </div>

        </section >
    )
}