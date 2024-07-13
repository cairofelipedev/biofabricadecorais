import SimpleSlider from "../SliderProducts/SliderProducts";
import style from './Products.module.css'

export default function Products() {

    return (
        <>
            <div className={`${style.container} max-w-7xl mx-auto py-10`}>
                <div className="lg:grid lg:grid-cols-2 gap-[40px]">
                    {/* Text Area */}
                    <div className={style.textArea}>
                        <h2 className={`${style.titleSection} font-versus-medium`}>Um mix de produtos Sencacional</h2>
                        <p className={style.subtext}>A qualidade dos nossos produtos é responsável por grande parte do nosso sucesso, possuímos fabricação própria, proporcionando um controle de qualidade e experiência do cliente única contudo padronizada. </p>
                    
                        <div className={`${style.ourNumbers} font-criteria`}>
                            {/* <h3>Nossos números</h3> */}
                            <ul className={style.ourNumbersList}>
                                <li className={style.first}>
                                    <h4>
                                       <b>+ 12</b> <br />
                                       Produtos
                                    </h4>
                                </li>
                                <li className={style.second}>
                                    <h4>
                                       <b>+ 25</b> <br />
                                       Sabores
                                    </h4>
                                </li>
                                <li className={style.last}>
                                    <h4>
                                       <b>+ 300</b> <br />
                                       Combinações
                                    </h4>
                                </li>
                            </ul>
                        </div>

                        {/* Button Products */}
                        <a className={`${style.buttonProducts} font-criteria`} href="/produto/creme-de-ninho">
                            Ver todos os produtos
                            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_206_140)">
                                <path d="M15.8476 6.36441C15.8476 5.81198 15.399 5.36341 14.8466 5.36341L7.77552 5.36341C7.22309 5.36341 6.77452 5.81198 6.77452 6.36441C6.77452 6.91684 7.22309 7.36541 7.77552 7.36541L12.4358 7.3632L5.65641 14.1426C5.26529 14.5337 5.26529 15.1657 5.65641 15.5568C6.04753 15.9479 6.6795 15.9479 7.07062 15.5568L13.8478 8.77962L13.85 13.4355C13.85 13.9879 14.2986 14.4365 14.851 14.4365C15.4034 14.4365 15.852 13.9879 15.852 13.4355L15.852 6.36441H15.8476Z" fill="white"/>
                                </g>
                                <defs>
                                <clipPath id="clip0_206_140">
                                <rect width="14" height="16" fill="white" transform="translate(0 9.90039) rotate(-45)"/>
                                </clipPath>
                                </defs>
                            </svg>
                        </a>
                    </div>

                    <div className="">
                        <SimpleSlider />
                    </div>
                </div>
            </div>
        </>
    );
}