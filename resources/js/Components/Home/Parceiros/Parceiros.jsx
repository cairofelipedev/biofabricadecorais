import { Link } from '@inertiajs/react'
import style from './Parceiros.module.scss'

export default function Parceiros() {
    return (
        <section className={`${style.container} max-w-7xl mx-auto lg:px-24 px-10`}>
            <div className={style.contentArea}>

                {/* Counter */}
                {/* <div className={`${style.counter} ${style.second}`}>
                    04
                </div> */}
                <h2 className={style.sectionTitle}>Parceiros BFC</h2>
                <p className={style.subTitle}>Junte-se à
                    Biofábrica. e nos ajude a salvar corais. <br />
                    Conheça nossos parceiros e se inspire para sua iniciativa também fazer parte desta causa.</p>
            </div>
            {/* Gird Cards */}
            <div className={style.areaBanner}>
                <img src="./parceiros1.png" alt="" />
            </div>
            

            {/* <p className={style.textDescription}><b>Retorno</b>  em mídia espontânea até <b>20 vezes<br /> maior</b> que o valor investido na parceria</p> */}
            <div className={style.buttonsArea}>
                {/* call to action Principal */}
                <Link href="/projetos" className={style.callToActionPrincipal}>
                    Seja um parceiro
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" /></svg>
                </Link>
                <Link href="/parceiros" className={style.callToActionSecun}>
                    Parceiros
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" /></svg>
                </Link>
            </div>
        </section>
    )
}