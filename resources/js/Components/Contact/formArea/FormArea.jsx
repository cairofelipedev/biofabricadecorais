import style from './FormArea.module.scss'

export default function () {
    return (
        <section className={`${style.Formulario} ${style.Telalogin}`}>
            
            <div className={style.Formarea2}>
                <img src="./BANNER-05.jpg" alt="" />

                <div className={style.TextoFlutuanteLogin}>
                    <h2>Get<br/>Evrything<br/>You Want</h2>
                    <p>You can get evreything you want if you work hard.<br/>trust the process, and stick to the plan</p>
                </div>
            </div>

            <form className={style.AreaContainerLogin} id="" method="post" action="">
                <img className={`${style.Imagemlogoformularios} ${style.loginlogo}`} src="./logo.png" alt=""/>
                
                <div className={style.AreaTextoSupeiorLogin}>
                    <h1>Bem vindo de volta</h1>
                    <p>Insira seu email e senha para acessar sua conta</p>
                </div>
    
                <label className={`${style.Formlabel} ${style.loginlabel}`} id="" for="">E-mail </label>
                <input type="text" className={style.Frominput} id='' placeholder='Insira deu email'/>
                
                <label className={`${style.Formlabel} ${style.loginlabel}`} id="" for="">Senha </label>
                <input type="text" className={style.Frominput} id='' placeholder='Insira sua senha'/>
                
                <label className={`${style.Formlabel} ${style.loginlabel}`} id="" for="">Senha </label>
                <input type="text" className={style.Frominput} id='' placeholder='Insira sua senha'/>
                
                <label className={`${style.Formlabel} ${style.loginlabel}`} id="" for="">Senha </label>
                <input type="text" className={style.Frominput} id='' placeholder='Insira sua senha'/>

                <div className={style.Areamanterconectadoeesqueceusenha}>
                    
                    <a className={`${style.Formlabel} ${style.loginlabel} ${style.Esqueceusenha}`} href="">Esqueceu a senha?</a>
                </div>
                
                <button id="" className={style.Formbutton} type="submit">Entrar</button>
                <a className={style.Formsecodarybutton} href="">Cadastre-se</a>
            </form>
            
        </section>
    )
}