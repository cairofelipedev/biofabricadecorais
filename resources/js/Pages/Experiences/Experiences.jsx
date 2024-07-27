import style from './Experiences.module.scss';
import Footer from "@/Components/Home/Footer/Footer";
import Hero from "@/Components/Home/Hero/Hero";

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
                       Agende agora
                    </button>
                </div>
            </div>
        </div>
    );
}


export default function ProductCards() {
    return (
        <>
        <Hero />
        <section className={style.container}>
            {/* Title Area */}
            <div className={style.titleArea}>
                <h1 className={style.titleSection}>Experiências para você atuar diretamente na recuperação do ambiente natural local.</h1>
            </div>

            <div className={`${style.contai} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20`}>
                <Card
                    title={'Despertar Coralíneo:'}
                    img={'/floatingImageAbout1.png'} // Exemplo de URL da imagem
                    alt={'Imagem de coral'} // Texto alternativo da imagem
                    description={'Uma experiência exclusiva de cultivo de corais.'}
                />
                <Card
                    title={'Propósito Recifal:'}
                    img={'./floatingImageAbout1.png'} // Exemplo de URL da imagem
                    alt={'Imagem de coral'} // Texto alternativo da imagem
                    description={'Uma experiência única com jangada, flutuação, coral e ciência.'}
                />
                <Card
                    title={'Liberdade Azul:'}
                    img={'./floatingImageAbout1.png'} // Exemplo de URL da imagem
                    alt={'Imagem de coral'} // Texto alternativo da imagem
                    description={'Um registro memorável da sua experiência de regenerar corais.'}
                />
                <Card
                    title={'Imersão oceânica:'}
                    img={'./floatingImageAbout1.png'} // Exemplo de URL da imagem
                    alt={'Imagem de coral'} // Texto alternativo da imagem
                    description={'Um mergulho no mundo dos corais.'}
                />
            </div>
        </section>
        <Footer />
        
        
        </>
    );
}
