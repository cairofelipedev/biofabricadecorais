import style from './FormArea.module.scss'

export default function () {
    return (
        <section className={`${style.Formulario} ${style.Telalogin}`}>
            
            <div className={style.Formarea2}>
                <img src="https://images.unsplash.com/photo-1665686306574-1ace09918530?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />

                <div className={style.TextoFlutuanteLogin}>
                    <h2>Get<br/>Evrything<br/>You Want</h2>
                    <p>You can get evreything you want if you work hard.<br/>trust the process, and stick to the plan</p>
                </div>

                <form className={style.AreaContainerLogin} id="" method="post" action="">
                    <img className={`${style.Imagemlogoformularios} ${style.loginlogo}`} src="https://themosvagas.com.br/wp-content/themes/logger/img/logo.png" alt=""/>
                    
                    <div class="Area-Texto-Supeior-Login">
                        <h1>Bem vindo de volta</h1>
                        <p>Insira seu email e senha para acessar sua conta</p>
                    </div>
        
                    <label className={`${style.Formlabel} ${style.loginlabel}`} id="" for="">E-mail </label>
                    <input type="text" className={style.Frominput} id='' placeholder='Insira deu email'/>
                    
                    <label className={`${style.Formlabel} ${style.loginlabel}`} id="" for="">Senha </label>
                    <input type="text" className={style.Frominput} id='' placeholder='Insira sua senha'/>

                    <div className={style.Areamanterconectadoeesqueceusenha}>
                        
                        <div className={style.Manterconctado}>
                            <input type="checkbox" name="" id="" placeholder="Mantenha-me conectado"/>
                            <label className={`${style.Formlabel} ${style.loginlabel}`} id="" >Mantenha-me conectado</label>
                        </div>
                        
                        <a className={`${style.Formlabel} ${style.loginlabel} ${style.Esqueceusenha}`} href="">Esqueceu a senha?</a>
                    </div>
                    
                    <button id="" className={style.Formbutton} type="submit">Entrar</button>
                    <a className={style.Formsecodarybutton} href="">Cadastre-se</a>
                </form>
            </div>
        </section>
    )
}