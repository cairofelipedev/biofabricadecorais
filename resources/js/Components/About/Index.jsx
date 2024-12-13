import { useRef } from 'react';
import style from '@/Components/About/About.module.scss'
import { motion, useScroll, useTransform } from 'framer-motion';
import Activites from './Activities';
import TimeLine from './TimeLine';
import Process from './Process';
import Depoiment from './Depoiment';
import AreaProducts from '../Home/AreaProducts/AreaProducts';
import Parceiros from './Parceiros/Parceiros';
import SectionServicos from './SectionServicos/SectionServicos';

export default function About() {

    return (
        <>

            <section className={`${style.container}`}>
                {/* Text Area */}
                <div className={style.textContainer}>
                    {/* Title */}
                    <h2 className={style.title}>O que buscamos?</h2>
                    {/* Divisor */}
                    <div className={style.divisor}></div>
                    {/* Text Area */}
                    <div className={style.textArea}>
                        <h3 className={style.subTitle}>Integrar as atividades de restauração de corais com a perspectiva de trabalho e social dos mais diversos setores da sociedade.</h3>
                        <p>De forma, que a restauração seja vista como algo que promove a manutenção do nosso modo de vida e não como um enclave, impossível de se conciliar com os diferentes setores da sociedade. Para isso, desenvolvemos programas, onde buscamos engajar comunidades em prol da restauração de corais, a partir de mecanismos de geração de renda que possibilitem que essas pessoas gradualmente deixem de exercer práticas não aderentes a promoção da resiliência recifal.</p>
                    </div>
                </div>
            </section>


            <section className={`${style.container}`}>
                {/* Text Area */}
                <div className={style.textContainer}>
                    {/* Title */}
                    <h2 className={style.title}>Nossa Atuação</h2>
                    {/* Divisor */}
                    <div className={style.divisor}></div>
                    {/* Text Area */}
                    <div className={style.textArea}>
                        <h3 className={style.subTitle}>Na restauração dos Recifes de Corais</h3>
                        <p>É executada a partir do uso de ferramentas biotecnologias  e uma perspectiva multidisciplinar de atuação, via a comercialização de 6 macro categorias de produtos</p>
                    </div>
                </div>
            </section>

            <AreaProducts />
            {/* <TimeLine /> */}
            {/* <SectionServicos /> */}
            {/* <Parceiros /> */}
            {/* <Depoiment /> */}
        </>
    );
}