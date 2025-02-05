import style from './SeviceCard.module.css'

export default function SimpleCard({urlImage, label, animationClass, linkClassAnimation, headLine, text, modallstate, modalDescription}) {

    return(
        // Simple Card
        <article className={`${style.simpleCard}  cardComModal ${linkClassAnimation} ${animationClass}`} onClick={modallstate}>
            
            {/* Imagem Area */}
            <div className={`${style.simpleCardImage}`}>
                <div className={style.imageArea}>
                    <img loading="lazy" className={style.backgroundImageCard}  src={urlImage} alt="" />
                </div>
                
                <h1>{label}</h1>

                <span className={style.iconCard}>
                    <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white"/>
                    </svg>
                </span>

                <img loading="lazy" className={style.iconGiratorio}  src=".\images\icone-giratorio.png" alt="" />
            </div>

            {/* Text Area */}
            <div className={style.textCardArea}>
                {/* <h2>{headLine}</h2> */}
                <p>{text}</p>
                <button>
                    <div className={style.iconArea}>
                        <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.57185 2.8125C8.57185 2.19023 8.09305 1.6875 7.50042 1.6875C6.90778 1.6875 6.42899 2.19023 6.42899 2.8125V7.875H1.60756C1.01493 7.875 0.536133 8.37773 0.536133 9C0.536133 9.62227 1.01493 10.125 1.60756 10.125H6.42899V15.1875C6.42899 15.8098 6.90778 16.3125 7.50042 16.3125C8.09305 16.3125 8.57185 15.8098 8.57185 15.1875V10.125H13.3933C13.9859 10.125 14.4647 9.62227 14.4647 9C14.4647 8.37773 13.9859 7.875 13.3933 7.875H8.57185V2.8125Z" fill="white"/>
                        </svg>
                    </div>    
                    Sobre o projeto
                </button>
            </div>

            <p className={`${style.modalDescriptionModal} modalDescription`}>{modalDescription}</p>

        </article>
    )
}