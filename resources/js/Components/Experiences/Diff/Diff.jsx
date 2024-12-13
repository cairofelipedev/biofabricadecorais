import style from './Diff.module.scss'

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react'

export default function Diff({onePage}) {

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
        <section ref={container} id='diferenciais' className={`${style.containerGeneral} ${onePageComponentStyle}`}>

            <article className={style.containerTextArea}>
                {/* Text Area */}
                <div className={style.textArea}>
                    
                    {/* Title */}
                    <h1 className={`${style.title} ${style.titleSection}`}>
                        Principais <b>diferenciais</b> das experiências de <b>turismo regenerativo</b> Biofábrica de Corais
                    </h1>
                    {/* Description */}
                    <ul className={style.cheklist}>
                        <li>
                            <div className={style.iconArea}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"/></svg>
                            </div>
                            <p>Bioturista ajuda a salvar corais tornando-se "cientista" por um dia</p>
                        </li>
                        <li>
                            <div className={style.iconArea}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"/></svg>
                            </div>
                            <p>Bioturista participa da experiência de Adotar um Coral</p>
                        </li>
                        <li>
                            <div className={style.iconArea}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"/></svg>
                            </div>
                            <p>A jornada é conduzida por uma equipe multidisciplinar</p>
                        </li>
                        <li>
                            <div className={style.iconArea}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"/></svg>
                            </div>
                            <p>A jornada não se resume ao dia da experiência</p>
                        </li>
                        <li>
                            <div className={style.iconArea}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"/></svg>
                            </div>
                            <p>E o Bioturista ainda visita a área do nosso berçário</p>
                        </li>
                    </ul>
                    
                </div>
            </article>

            {/* Container Premios */}
            <div className={style.containerPremios}>
                <video autoPlay muted loop src="./video/videobfc2.mp4"></video>
                
            </div>
        </section>
    )
}