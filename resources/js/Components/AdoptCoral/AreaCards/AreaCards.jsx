import style from './AreaCards.module.scss'

export default function AreaCards() {
    return (
        <section className={style.container}>
            {/* Product Image Area */}
            <div className={style.productImageArea}>
                <img src="./imageCoral.png" alt="" />
            </div>
        </section>
    )
}