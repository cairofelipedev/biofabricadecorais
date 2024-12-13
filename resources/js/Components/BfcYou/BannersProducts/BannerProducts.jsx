import style from './BannerProducts.module.scss'

export default function BannerProducts() {
    return (
        <section id='produtos' className={style.container}>
            <div className={style.titleArea}>
                <div className={style.iconDecor}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M160 112c0-35.3 28.7-64 64-64s64 28.7 64 64l0 48-128 0 0-48zm-48 48l-64 0c-26.5 0-48 21.5-48 48L0 416c0 53 43 96 96 96l256 0c53 0 96-43 96-96l0-208c0-26.5-21.5-48-48-48l-64 0 0-48C336 50.1 285.9 0 224 0S112 50.1 112 112l0 48zm24 48a24 24 0 1 1 0 48 24 24 0 1 1 0-48zm152 24a24 24 0 1 1 48 0 24 24 0 1 1 -48 0z"/></svg>
                </div>
                <h2>Conhecendo os Produtos</h2>
                {/* <h3>Neste programa, a criatividade se transforma em um poderoso instrumento para apoiar e proteger os corais e algumas de suas sutilezas, são demonstradas através das peças produzidas pela nossa equipe e nossos parceiros.</h3> */}
            </div>
        
            <div className={style.gridCards}>
                <CardBanner 
                    img={'./projetos.webp'}
                    product={'Projetos'}
                    description={'Frente de trabalho que foca na restauração de corais e sensibilização do público geral, via atividades de PDI, patrocínio e prestação de serviços.'}
                    link={'/projetos'}
                />
                <CardBanner 
                    img={'./turismo.webp'}
                    product={'Turismo Regenerativo'}
                    description={'Programa exclusivo no Brasil. Envolve a Biofábrica de Corais, a comunidade local e os turistas na restauração dos recifes de corais. Premiado no mercado do turismo, já contou com mais de 200 visitantes no cultivo de cerca de 2.000 corais em Porto de Galinhas (Ipojuca, PE) em uma jornada imersiva de sustentabilidade e impacto social. Possui, pelo menos 4 grupos de produtos turísticos, sendo a principal os produtos premium (imersivos), onde os turistas tornam-se cientistas por um dia.'}
                    link={'/turismoregenerativo'}
                />
                <CardBanner 
                    img={'./adocao.webp'}
                    product={'Adoção de corais'}
                    description={'A adoção de corais possui como premissa acelerar o programa de transplantação de corais BFC. E promove a conexão e o engajamento de pessoas de qualquer lugar do planeta com os recifes brasileiros. Conta com a tutela de pessoas físicas e jurídicas e a jornada de adoção pode ser personalizada de acordo com os objetivos de um dado parceiro.'}
                    link={'/adote'}
                />
                <CardBanner 
                    img={'./educabio.webp'}
                    product={'Educa bio'}
                    description={'Participe deste programa destinado a difundir a cultura oceânica, emergência climática e a biodiversidade recifal.Atende diversos públicos e seu principal foco passa por oferecer ao  público a compreensão da cultura oceânica, dos ecossistemas recifais e do trabalho da BFC, por meio de oficinas, palestras, cursos, eventos e afins.'}
                    link={'/educa-bio'}
                />
            </div>
        </section>
    )
}

export function CardBanner({img, alt, product, description, link}) {
    return (
        <article className={style.cardBanner}>
            <img className={style.imageBg} src={img} alt={alt} />

            <div className={style.textArea}>
                <h1>{product}</h1>
                <p>{description}</p>
            </div>

            <a className={style.linkButton} href={link}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"/></svg>
            </a>
        </article>
    )
}