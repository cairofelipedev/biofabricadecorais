import style from './Products.module.css'

export default function Products() {

    return (
        <>
            <div className={`${style.container} max-w-7xl mx-auto lg:py-10`}>
                <div className="">
                    {/* Text Area */}
                    <div className='text-center lg:px-44'>
                        <h2 className={`${style.titleSection} font-versus-medium`}>Nossa missão é salvar os<br></br> corais brasileiros</h2>
                        <p className={`${style.subtext} text-lg`}>Já são <span className='text-sky-500'>1.200 mudas</span> em cultivo. Nossa meta é chegar <span className='text-sky-500'>a 6.000 até o<br></br> fim de 2023.</span></p>

                        <div className={`${style.ourNumbers} font-criteria`}>
                            {/* <h3>Nossos números</h3> */}
                            <ul className={`${style.ourNumbersList} grid grid-cols-3 lg:px-44 py-10`}>
                                <li className={style.first}>
                                    <div className='flex justify-center py-4'>
                                        <img src="./farmacia.png" alt="" />
                                    </div>
                                    <div>
                                        <h4>
                                            <b>+ 2.000</b> <br />
                                            Corais plantados
                                        </h4>
                                    </div>
                                </li>
                                <li className={style.second}>
                                    <div className='flex justify-center py-4'>
                                        <img src="./coracao.png" alt="" />
                                    </div>
                                    <div>
                                        <h4>
                                            <b>+ 500</b> <br />
                                            Corais manejados
                                        </h4>
                                    </div>
                                </li>
                                <li className={style.last}>
                                    <div className='flex justify-center py-4'>
                                        <img src="./snorkel.png" alt="" />
                                    </div>
                                    <div>
                                        <h4>
                                            <b>+ 10M</b> <br />
                                            Pessoas impactadas
                                        </h4>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        {/* Button Products */}
                        <div className='flex justify-center items-center lg:gap-10 gap-4'>
                            <button>
                                <a className={`${style.buttonProducts} font-criteria`} href="">
                                    Adote um Coral
                                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g clip-path="url(#clip0_206_140)">
                                            <path d="M15.8476 6.36441C15.8476 5.81198 15.399 5.36341 14.8466 5.36341L7.77552 5.36341C7.22309 5.36341 6.77452 5.81198 6.77452 6.36441C6.77452 6.91684 7.22309 7.36541 7.77552 7.36541L12.4358 7.3632L5.65641 14.1426C5.26529 14.5337 5.26529 15.1657 5.65641 15.5568C6.04753 15.9479 6.6795 15.9479 7.07062 15.5568L13.8478 8.77962L13.85 13.4355C13.85 13.9879 14.2986 14.4365 14.851 14.4365C15.4034 14.4365 15.852 13.9879 15.852 13.4355L15.852 6.36441H15.8476Z" fill="white" />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_206_140">
                                                <rect width="14" height="16" fill="white" transform="translate(0 9.90039) rotate(-45)" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </a>
                            </button>
                            <button>
                                <a className={`${style.buttonProducts2} border border-black rounded-full font-criteria`} href="">
                                    Conheça nosso processo
                                </a>
                            </button>
                        </div>
                    </div>
                </div>
            </div >
        </>
    );
}