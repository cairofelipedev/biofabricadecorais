import { useRef } from 'react';
import style from './Missao.module.scss'
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Missao() {
    const container = useRef()
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start end', 'end start']
    })

    return (
        <>
            <section className={`${style.container}`} ref={container}>

                {/* Content Area */}
                <div className={style.contentArea}>
                    {/* Section Title */}
                    <div className={style.iconDecor}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M182.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L128 109.3l0 293.5L86.6 361.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 402.7l0-293.5 41.4 41.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-96-96z" /></svg>
                    </div>
                    <h2 className={style.sectionTitle}>Missão BFC</h2>
                </div>

                <div className={style.containerArea}>

                    <div className={style.infoArea}>
                        <h3 className='text-bfcblue'>Nossa Missão com a
                            <br /> Restauração dos Recifes de Corais</h3>
                        <p className={style.subTitle}>
                            Buscamos integrar a restauração de corais à vida social e econômica de diferentes setores da sociedade, promovendo um impacto positivo tanto no meio ambiente quanto nas comunidades locais.
                            <br /><br />
                            Acreditamos que a restauração dos recifes não deve ser vista como uma ação isolada, mas sim como uma iniciativa essencial para a preservação do nosso modo de vida. Para isso, desenvolvemos programas que envolvem diretamente as comunidades, criando oportunidades de geração de renda sustentável. Dessa forma, incentivamos práticas que fortalecem a resiliência recifal e reduzimos a dependência de atividades prejudiciais ao ecossistema marinho.
                        </p>
                    </div>
                    <div className={style.imageArea}>
                        <img src="./universo2.jpg" alt="" />
                    </div>
                </div>
            </section >
        </>
    );
}