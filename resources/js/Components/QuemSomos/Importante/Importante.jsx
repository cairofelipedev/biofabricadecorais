import style from './Importante.module.scss'

export default function Importante() {

    return (
        <>
            <section className={`${style.container}`}>

                {/* Content Area */}
                <div className={style.contentArea}>
                    {/* Section Title */}
                    <div className={style.iconDecor}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                            <path d="M182.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L128 109.3l0 293.5L86.6 361.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 402.7l0-293.5 41.4 41.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-96-96z" />
                        </svg>
                    </div>
                    <h2 className={style.sectionTitle}>Por que esse trabalho é importante</h2>
                </div>

                <div className={style.containerArea}>
                    <div className={style.imageArea}>
                        <img src="./universo4.jpg" alt="" />
                    </div>

                    <div className={style.infoArea}>
                        <p className={style.subTitle}>
                            Atuar em prol dos recifes de corais é uma das ações mais urgentes e emergentes desde o início deste século. Os recifes de corais são fundamentais para a manutenção da biodiversidade, a proteção da costa e a promoção da economia, enquanto esses ecossistemas estão estáveis. Segundo o IPCC (2022), estima-se que até 2050, 90% dos corais podem ser extintos, devido ao fenômeno de branqueamento de corais, que pode provocar mortalidade nos corais e é causado sobretudo pelo aquecimento global.
                        </p>

                        <ul className={style.statsArea}>
                            <li className={style.stat}>
                                <h3>+6mil</h3>
                                <p>Corais manejados</p>
                            </li>
                            <li className={style.stat}>
                                <h3>+200</h3>
                                <p>Pessoas<br />engajadas</p>
                            </li>
                            <li className={style.stat}>
                                <h3>+20</h3>
                                <p>Comércio local<br />engajado</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </section >
        </>
    );
}