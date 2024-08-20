import { useRef } from 'react';
import style from '@/Components/About/About.module.scss'
import { motion, useScroll, useTransform } from 'framer-motion';
import Activites from './Activities';
import TimeLine from './TimeLine';
import Process from './Process';
import Depoiment from './Depoiment';

export default function About() {
    // Container 1
    const container2 = useRef()
    const { scrollYProgress } = useScroll({
        target: container2,
        offset: ['start end', 'end start']
    })

    // COntainer 2
    const container1 = useRef()
    const { scrollYProgress2 } = useScroll({
        target: container1,
        offset: ['start end', 'end start']
    })

    const topFloatingSm = useTransform(scrollYProgress, [0, 1], [50, -100])
    const topFloatingLg = useTransform(scrollYProgress, [0, 1], [300, -100])

    return (
        <>
            <div className={style.containerLine}>
                <svg className={style.line} width="1920" height="1111" viewBox="0 0 1920 1111" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1923 1C1818.5 11.6667 1620.8 93 1666 333C1711.2 573 1594.5 666 1530.5 682.5C1294.5 712.833 829.9 822.2 859.5 1017C889.1 1211.8 298.167 1056.5 -1 954.5" stroke="#35bbed" />
                </svg>
            </div>
            <div className={style.containerLine2}>
                <svg className={style.line2} width="1920" height="1111" viewBox="0 0 1920 1111" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M-1 1C103.5 11.6667 301.2 93 256 333C210.8 573 327.5 666 391.5 682.5C627.5 712.833 1092.1 822.2 1062.5 1017C1032.9 1211.8 1623.83 1056.5 1923 954.5" stroke="#DDE4EF" />
                </svg>
            </div>

            <section className={`${style.container}`} ref={container1}>



                {/* Text Area */}
                <div className={style.textArea}>
                    {/* Title */}
                    <h1 className={style.title}>Nossa missão é salvar os corais</h1>
                    {/* Description */}
                    <p className={style.description}>
                        A Biofábrica de Corais realiza um conjunto de atividades ligadas ao manejo de corais, educação ambiental e a áreas correlatas. De forma que essas atividades convirjam para  a aplicação da Metodologia Biofábrica de Corais de Restauração de ambientes recifais.
                        <br /><br />
                        Nossa atuação na restauração dos recifes de Corais é executada a partir do uso de ferramentas biotecnologias  e uma perspectiva multidisciplinar de atuação, via a comercialização de 6 macro categorias de produtos
                    </p>
                </div>

                {/* Floating Image */}
                <Activites />

            </section>


            <section className={style.container} ref={container2}>

                {/* Text Area */}
                <div className={style.textArea}>
                    {/* Title */}
                    <h1 className={style.title}>Por que nosso trabalho é<br></br>importante?</h1>
                    {/* Description */}
                    <p className={style.description}>
                        Atuar em prol dos recifes de corais é uma das ações mais urgentes e  emergentes deste início deste século.  Os recifes de corais são fundamentais para a manutenção da  biodiversidade, a proteção da costa e a promoção da economia, enquanto esses ecossistemas estão seriamente ameaçados devido às  ações humanas e mudanças climáticas.
                        <br /><br />
                        Segundo o IPCC (2022), estima-se que até 2050, 90% dos corais podem  ser extintos, devido ao fenômeno de “branqueamento de corais”, que  pode provocar mortalidade nos corais e é causado sobretudo pelo  aquecimento global.
                    </p>
                </div>
            </section>
            <TimeLine />
            <Process />
            <Depoiment />
        </>
    );
}