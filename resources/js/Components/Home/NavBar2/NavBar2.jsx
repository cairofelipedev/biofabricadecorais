import CartModal from '@/Components/Cart/CartModal'
import style from './NavBar2.module.scss'


export default function NavBar2() {
    return (
        <nav className={style.navBar}>
            {/* logo */}
            <a href="/">
                <img className={style.logo} src="./logoWhite.png" alt="logo" />
            </a>

            {/* Links */}
            <div className={style.areaLinks}>
                <a href='/turismoregenerativo'>Turismo Regenerativo</a>
                <a href='/educabio'>Educa Bio</a>
                <a href='/adote'>Adoção</a>
                <a href='/loja'>Loja</a>
                <a href='/quem-somos#projetos'>Projetos</a>
            </div>

            {/* Buttons Area */}
            <div className={style.buttonsArea}>
                <button className={style.shopButton}>
                    <CartModal />
                </button>

                <a href='/adote' className={style.callToAction}>
                    Adote um coral
                    <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="#fff"/>
                    </svg>
                </a>
            </div>
            
            {/* Menu Mobile */}
            <button className={style.buttonMobile}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>
            </button>
        </nav>
    )
}