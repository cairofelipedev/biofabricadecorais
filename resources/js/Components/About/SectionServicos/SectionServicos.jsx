import { useState, useEffect } from 'react'
import ServiceCard from '../Cards/SeviceCard'
import style from './SectionServicos.module.css'
import ModalInformation from '../ModalInformationComponent/ModalInformation'
import { Link } from '@inertiajs/react'

export default function SectionServicos({ onePage }) {

    const [modalIsOpen, setModalIsOpen] = useState(false)

    var modalState = function handleOpenModal() {
        setModalIsOpen(!modalIsOpen)
    }

    const [titulo, setTitulo] = useState(0)
    const [description, setDescription] = useState(0)
    const [image, setImage] = useState(0)

    useEffect(() => {

        const cardsServiceList = document.querySelectorAll('.cardAnimation1')
        cardsServiceList.forEach((cardService) => {
            cardService.addEventListener('click', () => {
                // var titulo = cardService.querySelector('h2').innerText
                var descricao = cardService.querySelector('.modalDescription').innerText
                var imagem = cardService.querySelector('img').src
                // setTitulo(titulo)
                setDescription(descricao)
                setImage(imagem)
            })
        })
    })

    let onePageComponentStyle = ''
    if (onePage) {
        onePageComponentStyle = style.onepage
    }

    return (
        <section className={`${style.container}
        smatphone:pr-[20px] smatphone:pl-[20px] tablet:pr-[20px] tablet:pl-[20px] laptop:pr-[80px] laptop:pl-[80px] smallDesktop:pr-[100px] smallDesktop:pl-[100px]
        pt-[20px] pb-[80px]`}>
            <div className={style.heroTextArea}>
                <h1>Projetos, Patriocínios, Prestação de Serviçoss</h1>
                <div className={style.areaText}>
                    <p>Os serviços oferecidos pela Biofábrica de Corais (BFC) viabilizam a implementação de <span className='font-semibold'>Programas de Restauração Recifal</span> em diferentes regiões. Nossa metodologia é estruturada em quatro etapas que podem ser executadas de forma gradual ou integral, garantindo máxima eficiência na recuperação dos recifes de corais.</p>
                    <p className='mt-4'>Nossos serviços abrangem diversas frentes, incluindo:
                    </p>
                    <p className='mb-4'>
                        <span className='font-semibold'>Pesquisa, Desenvolvimento e Inovação (PDI)</span>
                    </p>
                    <p>
                        Investimos continuamente na inovação e aprimoramento das técnicas de manejo de corais, garantindo soluções cada vez mais eficazes para a conservação marinha. Além disso, desenvolvemos produtos e processos personalizados, incorporando atividades como:
                    </p>
                    <p className='px-5'>
                        ● <strong>Validação de técnicas de manejo para restauração recifal;</strong> <br />
                        ● <strong>Ações de conscientização e educação ambiental para comunidades e stakeholders;</strong> <br />
                        ● <strong>Pesquisa aplicada ao aprimoramento da resiliência recifal e adaptação a mudanças climáticas.</strong> <br />
                    </p>

                    <p className='mb-4'>
                        <span className='font-semibold'>Patrocínio Institucional</span>
                    </p>
                    <p>
                        Empresas e instituições podem se associar à Biofábrica de Corais por meio do nosso programa de patrocínio, que oferece contrapartidas estratégicas, como:
                    </p>
                    <p className='px-5'>
                        ● <strong>Participação no programa de turismo ecológico da BFC;</strong> <br />
                        ● <strong>Divulgação da marca em nossos canais de comunicação e materiais institucionais;</strong> <br />
                        ● <strong>Oportunidade de alinhamento com uma causa ambiental de grande impacto.</strong> <br />
                    </p>

                    <p className='mb-4'>
                        <span className='font-semibold'>Prestação de Serviços com a Metodologia BFC (MBFC)</span>
                    </p>
                    <p>
                        A Metodologia BFC de restauração recifal é um conjunto de ações estruturadas para implementar programas de restauração de corais em áreas específicas. Esse serviço pode ser contratado por trades turísticos, prefeituras, órgãos públicos e empresas do setor ambiental <br />
                        Nosso compromisso é oferecer soluções inovadoras para a recuperação dos recifes de corais, alinhando ciência, tecnologia e impacto social para fortalecer a resiliência dos oceanos.

                    </p>
                </div>
            </div>

            <ModalInformation isOpen={modalIsOpen} onClose={modalState}>
                <div className={style.contentModal}>
                    {/* Area Image Modal */}
                    <div className={style.imageArea}>
                        <img src={image} alt={titulo} />
                    </div>

                    {/* Area Info Modal */}
                    <div className={style.areaInfo}>
                        {/* <h2>{titulo}</h2> */}
                        <p>{description}</p>
                        <a href="/contato" className={style.buttonContact}>
                            Faça um projeto conosco
                            <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black" />
                            </svg>
                        </a>
                    </div>
                </div>
            </ModalInformation>

            <h1 id='projetos' className={`${style.sectionTitle} ${onePageComponentStyle}`}>Clientes, patrocinadores e afins</h1>
            <section className={`${style.gridCardsProjects} ${style.first}`}>

                <ServiceCard
                    modallstate={modalState}
                    modalDescription={'Transplantação de corais como uma ferramenta complementar ao PAN CORAIS para a conservação de espécies coralíneas em risco de extinção.'}
                    linkClassAnimation="cardItemAnimation"
                    animationClass="cardAnimation1"
                    label={'2018-2022'}
                    urlImage={"https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/Fundacao-Grupo-Boticario-e1645048706421-300x72.png.webp"}
                    headLine={'Resgate de Flora (Epífitas e germoplasma)'}
                    text={'Transplantação de corais como uma ferramenta complementar ao PAN CORAIS para a conservação de espécies coralíneas em risco de extinção.'}
                />
                <ServiceCard
                    modallstate={modalState}
                    modalDescription={'Recuperação de Corais: desenvolvimento de métodos de diagnóstico, recuperação e transferência de tecnologia para a comunidade na recuperação de colônias de corais construtores impactados pelo óleo e por outros fatores.'}
                    linkClassAnimation="cardItemAnimation"
                    animationClass="cardAnimation1"
                    label={'2020'}
                    urlImage={"https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/Uber-e1645050748993-300x107.png.webp"}
                    headLine={'Inventário Faunístico'}
                    text={'Recuperação de Corais: desenvolvimento de métodos de diagnóstico, recuperação e transferência de tecnologia para a comunidade na recuperação de colônias de corais construtores impactados pelo óleo e por outros fatores.'}
                />
                <ServiceCard
                    modallstate={modalState}
                    modalDescription={'Um Mar de Histórias: Podcast com conteúdo educativo e de entretenimento para o público infantil, utilizando do debate científico em temas que envolvem o ambiente marinho.'}
                    linkClassAnimation="cardItemAnimation"
                    animationClass="cardAnimation1"
                    label={'2020 - 2021'}
                    urlImage={"https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/serrapilheira-e1645049503949-300x65.png.webp"}
                    headLine={'Inventário Faunístico'}
                    text={'Um Mar de Histórias: Podcast com conteúdo educativo e de entretenimento para o público infantil, utilizando do debate científico em temas que envolvem o ambiente marinho.'}
                />
                <ServiceCard
                    modallstate={modalState}
                    modalDescription={'Implementação de um programa de voluntariado e um site com dashboard para gestão de programas de restauração de corais.'}
                    linkClassAnimation="cardItemAnimation"
                    animationClass="cardAnimation1"
                    label={'2021 - 2022'}
                    urlImage={"https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/wwf-brasil-267x300.jpg.webp"}
                    headLine={'Inventário Faunístico'}
                    text={'Implementação de um programa de voluntariado e um site com dashboard para gestão de programas de restauração de corais.'}
                />
                <ServiceCard
                    modallstate={modalState}
                    modalDescription={'Avaliar os efeitos de transplantes para reabilitação, com foco na restauração de corais, visando embasar e subsidiar iniciativas mais abrangentes de restauração em ambientes coralíneos brasileiros.'}
                    linkClassAnimation="cardItemAnimation"
                    animationClass="cardAnimation1"
                    label={'2022'}
                    urlImage={"https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/wwf-brasil-267x300.jpg.webp"}
                    headLine={'Inventário Faunístico'}
                    text={'Avaliar os efeitos de transplantes para reabilitação, com foco na restauração de corais, visando embasar e subsidiar iniciativas mais abrangentes de restauração em ambientes coralíneos brasileiros.'}
                />
                <ServiceCard
                    modallstate={modalState}
                    modalDescription={'Coralizar: Modelo de implementação de um plano de Turismo Azul para Porto de Galinhas em que suas bases possam ser replicáveis.'}
                    linkClassAnimation="cardItemAnimation"
                    animationClass="cardAnimation1"
                    label={'2021 - 2022'}
                    urlImage={"https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/wwf-brasil-267x300.jpg.webp"}
                    headLine={'Inventário Faunístico'}
                    text={'Coralizar: Modelo de implementação de um plano de Turismo Azul para Porto de Galinhas em que suas bases possam ser replicáveis.'}
                />
                <ServiceCard
                    modallstate={modalState}
                    modalDescription={'Coalizão pelos Corais: Programa de turismo científico para integrar a comunidade local na resolução do problema da degradação recifal e da demanda por novos passeios.'}
                    linkClassAnimation="cardItemAnimation"
                    animationClass="cardAnimation1"
                    label={'2021 - 2022'}
                    urlImage={"https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/Fundacao-Grupo-Boticario-e1645048706421-300x72.png.webp"}
                    headLine={'Inventário Faunístico'}
                    text={'Coalizão pelos Corais: Programa de turismo científico para integrar a comunidade local na resolução do problema da degradação recifal e da demanda por novos passeios.'}
                />
                <ServiceCard
                    modallstate={modalState}
                    modalDescription={'Ferramentas biotecnológicas integradas ao turismo azul para restauração e preservação de recifes de corais.'}
                    linkClassAnimation="cardItemAnimation"
                    animationClass="cardAnimation1"
                    label={'2022'}
                    urlImage={"https://biofabricadecorais.com/wp-content/uploads/2022/03/CNPq_v2017_rgb-300x92.png"}
                    headLine={'Monitoramento Faunístico'}
                    text={'Ferramentas biotecnológicas integradas ao turismo azul para restauração e preservação de recifes de corais.'}
                />
            </section>
            <div className={`${style.heroTextArea} ${style.bottom}`}>
                <h1 className={style.areaDownText}>Gostou? Quer Saber Mais?</h1>
            </div>
            <Link href="/contato#projetos" className={style.callToActionPrincipal}>
                Entre em contato conosco
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" /></svg>
            </Link>
        </section>
    )
}