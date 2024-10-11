import style from './Premios.module.scss'

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react'

export default function Premios({onePage}) {

    const container = useRef()
    const { scrollYProgress } = useScroll ({
        target: container,
        offset: ['start start', 'end start']
    })
    
    const width = useTransform(scrollYProgress, [0, 1], [0, 1000])

    let onePageComponentStyle = ''
    if(onePage) {
        onePageComponentStyle = style.onepage
    }

    return (
        <section ref={container} className={`${style.containerGeneral} ${onePageComponentStyle}`}>

            <article className={style.containerTextArea}>
                {/* Text Area */}
                <div className={style.textArea}>

                    {/* Title */}
                    <h1 className={style.title}>Prêmios</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Somos uma startup de biotecnologia e restauração de ecossistemas recifais que atua com o foco em gerar produtos, processos e serviços que contribuam para a restauração e resiliência de corais.
                    </p>
                    <motion.div 
                        className={style.areaImage}
                        scrollYProgress={scrollYProgress}
                        style={{width}}
                    >
                        <img 
                            src="./Snorkel_04-e1654281855121.jpg" 
                            alt="" 
                        />
                    </motion.div>
                </div>
            </article>

            {/* Container Premios */}
            <div className={style.containerPremios}>

                <article className={style.container}>
                            
                    {/* Text Area */}
                    <div className={style.textArea}>
                        {/* Counter */}
                        <div className={`${style.counter} ${style.first}`}>
                            01
                        </div>
                        {/* Title */}
                        <h1 className={style.title}>Prêmio Braztoa de Sustentabilidade</h1>
                        {/* Description */}
                        <p className={style.description}>
                            Conquista do 1 lugar na categoria “Parceiros de Negócios” na 10 Edição do Prêmio
                        </p>
                        {/* Plus Button */}
                        <a href="" class={style.plusButton}>
                            <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_532_286)">
                                <path d="M0.18418 1.71602C0.0628906 1.53633 0 1.3207 0 1.10508C0 0.494141 0.494141 0 1.10508 0H6.01504C6.51816 0 6.98984 0.265039 7.2459 0.696289L10.323 5.82188C8.15781 6.0959 6.22168 7.10664 4.77969 8.60254L0.18418 1.71602ZM22.8113 1.71602L18.2203 8.60254C16.7783 7.10664 14.8422 6.0959 12.677 5.82188L15.7541 0.696289C16.0146 0.265039 16.4818 0 16.985 0H21.8949C22.5059 0 23 0.494141 23 1.10508C23 1.3207 22.9371 1.53633 22.8158 1.71602H22.8113ZM3.59375 15.0938C3.59375 12.9969 4.42673 10.9859 5.90944 9.50319C7.39215 8.02048 9.40313 7.1875 11.5 7.1875C13.5969 7.1875 15.6079 8.02048 17.0906 9.50319C18.5733 10.9859 19.4062 12.9969 19.4062 15.0938C19.4062 17.1906 18.5733 19.2016 17.0906 20.6843C15.6079 22.167 13.5969 23 11.5 23C9.40313 23 7.39215 22.167 5.90944 20.6843C4.42673 19.2016 3.59375 17.1906 3.59375 15.0938ZM11.8773 10.8307C11.7246 10.5162 11.2799 10.5162 11.1227 10.8307L10.1164 12.8701C10.0535 12.9959 9.93672 13.0813 9.80195 13.0992L7.54688 13.4271C7.20098 13.4766 7.06621 13.8988 7.31328 14.1459L8.94395 15.7361C9.04277 15.835 9.0877 15.9697 9.06523 16.109L8.67891 18.3506C8.62051 18.692 8.97988 18.957 9.28984 18.7953L11.3023 17.7352C11.4236 17.6723 11.5719 17.6723 11.6932 17.7352L13.7057 18.7953C14.0156 18.957 14.375 18.6965 14.3166 18.3506L13.9303 16.109C13.9078 15.9742 13.9527 15.835 14.0516 15.7361L15.6822 14.1459C15.9338 13.9033 15.7945 13.4811 15.4486 13.4271L13.198 13.0992C13.0633 13.0813 12.942 12.9914 12.8836 12.8701L11.8773 10.8307Z" fill="white"/>
                                </g>
                                <defs>
                                <clipPath id="clip0_532_286">
                                <rect width="23" height="23" fill="white"/>
                                </clipPath>
                                </defs>
                            </svg>

                        </a>
                    </div>

                </article>


                <article className={style.container}>
                            
                    {/* Text Area */}
                    <div className={style.textArea}>
                        {/* Counter */}
                        <div className={`${style.counter} ${style.first}`}>
                            02
                        </div>
                        {/* Title */}
                        <h1 className={style.title}>Prêmio Pernambuco de Turismo</h1>
                        {/* Description */}
                        <p className={style.description}>
                            Conquista do 1 lugar na categoria “Inovação e Sustentabilidade no Turismo” na 3 Edição do Prêmio
                        </p>
                        {/* Plus Button */}
                        <a href="" class={style.plusButton}>
                            <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_532_286)">
                                <path d="M0.18418 1.71602C0.0628906 1.53633 0 1.3207 0 1.10508C0 0.494141 0.494141 0 1.10508 0H6.01504C6.51816 0 6.98984 0.265039 7.2459 0.696289L10.323 5.82188C8.15781 6.0959 6.22168 7.10664 4.77969 8.60254L0.18418 1.71602ZM22.8113 1.71602L18.2203 8.60254C16.7783 7.10664 14.8422 6.0959 12.677 5.82188L15.7541 0.696289C16.0146 0.265039 16.4818 0 16.985 0H21.8949C22.5059 0 23 0.494141 23 1.10508C23 1.3207 22.9371 1.53633 22.8158 1.71602H22.8113ZM3.59375 15.0938C3.59375 12.9969 4.42673 10.9859 5.90944 9.50319C7.39215 8.02048 9.40313 7.1875 11.5 7.1875C13.5969 7.1875 15.6079 8.02048 17.0906 9.50319C18.5733 10.9859 19.4062 12.9969 19.4062 15.0938C19.4062 17.1906 18.5733 19.2016 17.0906 20.6843C15.6079 22.167 13.5969 23 11.5 23C9.40313 23 7.39215 22.167 5.90944 20.6843C4.42673 19.2016 3.59375 17.1906 3.59375 15.0938ZM11.8773 10.8307C11.7246 10.5162 11.2799 10.5162 11.1227 10.8307L10.1164 12.8701C10.0535 12.9959 9.93672 13.0813 9.80195 13.0992L7.54688 13.4271C7.20098 13.4766 7.06621 13.8988 7.31328 14.1459L8.94395 15.7361C9.04277 15.835 9.0877 15.9697 9.06523 16.109L8.67891 18.3506C8.62051 18.692 8.97988 18.957 9.28984 18.7953L11.3023 17.7352C11.4236 17.6723 11.5719 17.6723 11.6932 17.7352L13.7057 18.7953C14.0156 18.957 14.375 18.6965 14.3166 18.3506L13.9303 16.109C13.9078 15.9742 13.9527 15.835 14.0516 15.7361L15.6822 14.1459C15.9338 13.9033 15.7945 13.4811 15.4486 13.4271L13.198 13.0992C13.0633 13.0813 12.942 12.9914 12.8836 12.8701L11.8773 10.8307Z" fill="white"/>
                                </g>
                                <defs>
                                <clipPath id="clip0_532_286">
                                <rect width="23" height="23" fill="white"/>
                                </clipPath>
                                </defs>
                            </svg>

                        </a>
                    </div>

                </article>


                <article className={style.container}>
                            
                    {/* Text Area */}
                    <div className={style.textArea}>
                        {/* Counter */}
                        <div className={`${style.counter} ${style.first}`}>
                            03
                        </div>
                        {/* Title */}
                        <h1 className={style.title}>X Edição dos Prêmios Verdes</h1>
                        {/* Description */}
                        <p className={style.description}>
                            Selecionado como um dos 200 melhores projetos imparáveis do prêmio na categoria "Conservação de Habitats e Ecossistemas".
                        </p>
                        {/* Plus Button */}
                        <a href="" class={style.plusButton}>
                            <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_532_286)">
                                <path d="M0.18418 1.71602C0.0628906 1.53633 0 1.3207 0 1.10508C0 0.494141 0.494141 0 1.10508 0H6.01504C6.51816 0 6.98984 0.265039 7.2459 0.696289L10.323 5.82188C8.15781 6.0959 6.22168 7.10664 4.77969 8.60254L0.18418 1.71602ZM22.8113 1.71602L18.2203 8.60254C16.7783 7.10664 14.8422 6.0959 12.677 5.82188L15.7541 0.696289C16.0146 0.265039 16.4818 0 16.985 0H21.8949C22.5059 0 23 0.494141 23 1.10508C23 1.3207 22.9371 1.53633 22.8158 1.71602H22.8113ZM3.59375 15.0938C3.59375 12.9969 4.42673 10.9859 5.90944 9.50319C7.39215 8.02048 9.40313 7.1875 11.5 7.1875C13.5969 7.1875 15.6079 8.02048 17.0906 9.50319C18.5733 10.9859 19.4062 12.9969 19.4062 15.0938C19.4062 17.1906 18.5733 19.2016 17.0906 20.6843C15.6079 22.167 13.5969 23 11.5 23C9.40313 23 7.39215 22.167 5.90944 20.6843C4.42673 19.2016 3.59375 17.1906 3.59375 15.0938ZM11.8773 10.8307C11.7246 10.5162 11.2799 10.5162 11.1227 10.8307L10.1164 12.8701C10.0535 12.9959 9.93672 13.0813 9.80195 13.0992L7.54688 13.4271C7.20098 13.4766 7.06621 13.8988 7.31328 14.1459L8.94395 15.7361C9.04277 15.835 9.0877 15.9697 9.06523 16.109L8.67891 18.3506C8.62051 18.692 8.97988 18.957 9.28984 18.7953L11.3023 17.7352C11.4236 17.6723 11.5719 17.6723 11.6932 17.7352L13.7057 18.7953C14.0156 18.957 14.375 18.6965 14.3166 18.3506L13.9303 16.109C13.9078 15.9742 13.9527 15.835 14.0516 15.7361L15.6822 14.1459C15.9338 13.9033 15.7945 13.4811 15.4486 13.4271L13.198 13.0992C13.0633 13.0813 12.942 12.9914 12.8836 12.8701L11.8773 10.8307Z" fill="white"/>
                                </g>
                                <defs>
                                <clipPath id="clip0_532_286">
                                <rect width="23" height="23" fill="white"/>
                                </clipPath>
                                </defs>
                            </svg>

                        </a>
                    </div>

                </article>


                <article className={style.container}>
                            
                    {/* Text Area */}
                    <div className={style.textArea}>
                        {/* Counter */}
                        <div className={`${style.counter} ${style.first}`}>
                            04
                        </div>
                        {/* Title */}
                        <h1 className={style.title}>Prêmio Nacional do Turismo</h1>
                        {/* Description */}
                        <p className={style.description}>
                            Conquista do 1 lugar na categoria “Turismo Sustentável e ações de Mitigação e Adaptação ás Mudanças Climáticas" na edição de 2023 do Prêmio.
                        </p>
                        {/* Plus Button */}
                        <a href="" class={style.plusButton}>
                            <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_532_286)">
                                <path d="M0.18418 1.71602C0.0628906 1.53633 0 1.3207 0 1.10508C0 0.494141 0.494141 0 1.10508 0H6.01504C6.51816 0 6.98984 0.265039 7.2459 0.696289L10.323 5.82188C8.15781 6.0959 6.22168 7.10664 4.77969 8.60254L0.18418 1.71602ZM22.8113 1.71602L18.2203 8.60254C16.7783 7.10664 14.8422 6.0959 12.677 5.82188L15.7541 0.696289C16.0146 0.265039 16.4818 0 16.985 0H21.8949C22.5059 0 23 0.494141 23 1.10508C23 1.3207 22.9371 1.53633 22.8158 1.71602H22.8113ZM3.59375 15.0938C3.59375 12.9969 4.42673 10.9859 5.90944 9.50319C7.39215 8.02048 9.40313 7.1875 11.5 7.1875C13.5969 7.1875 15.6079 8.02048 17.0906 9.50319C18.5733 10.9859 19.4062 12.9969 19.4062 15.0938C19.4062 17.1906 18.5733 19.2016 17.0906 20.6843C15.6079 22.167 13.5969 23 11.5 23C9.40313 23 7.39215 22.167 5.90944 20.6843C4.42673 19.2016 3.59375 17.1906 3.59375 15.0938ZM11.8773 10.8307C11.7246 10.5162 11.2799 10.5162 11.1227 10.8307L10.1164 12.8701C10.0535 12.9959 9.93672 13.0813 9.80195 13.0992L7.54688 13.4271C7.20098 13.4766 7.06621 13.8988 7.31328 14.1459L8.94395 15.7361C9.04277 15.835 9.0877 15.9697 9.06523 16.109L8.67891 18.3506C8.62051 18.692 8.97988 18.957 9.28984 18.7953L11.3023 17.7352C11.4236 17.6723 11.5719 17.6723 11.6932 17.7352L13.7057 18.7953C14.0156 18.957 14.375 18.6965 14.3166 18.3506L13.9303 16.109C13.9078 15.9742 13.9527 15.835 14.0516 15.7361L15.6822 14.1459C15.9338 13.9033 15.7945 13.4811 15.4486 13.4271L13.198 13.0992C13.0633 13.0813 12.942 12.9914 12.8836 12.8701L11.8773 10.8307Z" fill="white"/>
                                </g>
                                <defs>
                                <clipPath id="clip0_532_286">
                                <rect width="23" height="23" fill="white"/>
                                </clipPath>
                                </defs>
                            </svg>

                        </a>
                    </div>

                </article>
            </div>
        </section>
    )
}