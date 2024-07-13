import style from './Footer.module.css'

export default function Footer() {
    return (
        <section className={`${style.container} mx-auto`}>
            {/* logos */}
            <div className={style.logosArea}>
                <img className={style.sideLogo} src="../images/logoFooter1.png" alt="Selo Segue o Lider" />
                
                <img className={style.logoPrincipal} src="../images/logoFooter3.png" alt="Selo Segue o Lider" />
                
                <img className={style.sideLogo} src="../images/logoFooter2.png" alt="Selo Segue o Lider" />
            </div>
            
            {/* Area Links */}
            <div className={style.areaLinks}>
                <h2 className='font-criteria'>A FRANQUIA QUE MAIS CRESCE NO BRASIL</h2>
                <ul className={`${style.links} lg:flex`}>
                    {/* Link */}
                    <li>
                        <a href="" className='font-versus-medium'>
                            Quem somos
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
                    </li>
                    {/* Link */}
                    <li>
                        <a href="" className='font-versus-medium'>
                            Produtos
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
                    </li>
                    {/* Link */}
                    <li>
                        <a href="" className='font-versus-medium'>
                            Unidades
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
                    </li>
                    {/* Link */}
                    <li>
                        <a href="" className='font-versus-medium'>
                            Fale conosco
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
                    </li>
                </ul>
            </div>
        </section>
    )
}