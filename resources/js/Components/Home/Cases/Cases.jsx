import style from './Cases.module.css'
import { BsArrowLeftShort } from "react-icons/bs";
import { BsArrowRightShort } from "react-icons/bs";

export default function Cases({ noBenefts }) {

    return (
        <section className={`max-w-7xl mx-auto lg:py-32 py-12 lg:px-24 px-10`}>
            {/* Cases Area */}
            <div className={style.casesArea}>
                {/* Text Area */}
                <div className={style.textArea}>
                    <div className='font-versus-medium'>
                        <h3 className='text-3xl font-bold'>Unesco</h3>
                        <h4 className='text-xs text-sky-500'>2021</h4>
                    </div>
                    <div className='pt-10'>
                        <img src="./aspas.png" alt="" />
                        <h1>O oceano fornece alimento condições de vida para mais de 3 bilhões de pessoas. Ele também é responsável por 30 milhões de empregos diretos, gerando uma riqueza de U$ 3 trilhões por ano, Isso significa que o oceano poderia ser classificado, em termos econômicos, como a quinta economia do mundo </h1>
                    </div>
                    <div className='grid grid-cols-10 lg:gap-4 gap-12'>
                        <button
                            class="middle none relative h-10 max-h-[40px] w-10 max-w-[40px] bg-gray-300 text-center font-sans text-xs font-medium uppercase text-white shadow-md transition-all hover:shadow-lg focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none rounded-full flex items-center justify-center flex items-center justify-center"
                            type="button"
                            data-ripple-light="true"
                        >
                            <span>
                                <BsArrowLeftShort size={28} className='text-black text-center' />
                            </span>
                        </button>

                        <button
                            class="middle none relative h-10 max-h-[40px] w-10 max-w-[40px] bg-gray-300 text-center font-sans text-xs font-medium uppercase text-white shadow-md transition-all hover:shadow-lg focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none rounded-full flex items-center justify-center"
                            type="button"
                            data-ripple-light="true"
                        >
                            <span>
                                <BsArrowRightShort size={28} className='text-black text-center' />
                            </span>
                        </button>

                    </div>
                </div>
                {/* Image Area*/}
                <div className={style.imageArea}>
                    <img src="./foto01.png" alt="" />
                </div>
            </div>
        </section>
    )
}