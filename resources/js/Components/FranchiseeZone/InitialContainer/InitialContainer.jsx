import style from './InitialContainer.module.css'
import { useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';

export default function InitialContainer({ status, canResetPassword }) {

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();

        post(route('login'));
    };

    return (
        <section className={`${style.container}`}>

            <div className={`${style.internalContainer} max-w-7xl mx-auto`}>

                {/* Left Area */}
                <div className={style.leftArea}>
                    <h2 className={`${style.titleSection} font-versus-medium`}>Novas Franquias</h2>

                    {/* News Grid */}
                    <div className={style.newsGrid}>
                        {/* HighLight Item */}
                        <article className={`${style.highlightItem} ${style.item}`}>
                            <img src="./images/franqueado4.jpg" alt="Imagem Franqueado" />
                            <span className={style.topIcon}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_108_13759)">
                                    <path d="M4.99997 7.19997C4.99997 6.6165 5.23176 6.05692 5.64434 5.64434C6.05692 5.23176 6.6165 4.99997 7.19997 4.99997H8.19997C8.78087 4.99964 9.33806 4.76957 9.74997 4.35997L10.45 3.65997C10.6544 3.45437 10.8975 3.29121 11.1652 3.17988C11.4329 3.06855 11.72 3.01123 12.01 3.01123C12.2999 3.01123 12.587 3.06855 12.8547 3.17988C13.1225 3.29121 13.3655 3.45437 13.57 3.65997L14.27 4.35997C14.682 4.76997 15.24 4.99997 15.82 4.99997H16.82C17.4034 4.99997 17.963 5.23176 18.3756 5.64434C18.7882 6.05692 19.02 6.6165 19.02 7.19997V8.19997C19.02 8.77997 19.25 9.33797 19.66 9.74997L20.36 10.45C20.5656 10.6544 20.7287 10.8975 20.8401 11.1652C20.9514 11.4329 21.0087 11.72 21.0087 12.01C21.0087 12.2999 20.9514 12.587 20.8401 12.8547C20.7287 13.1225 20.5656 13.3655 20.36 13.57L19.66 14.27C19.2504 14.6819 19.0203 15.2391 19.02 15.82V16.82C19.02 17.4034 18.7882 17.963 18.3756 18.3756C17.963 18.7882 17.4034 19.02 16.82 19.02H15.82C15.2391 19.0203 14.6819 19.2504 14.27 19.66L13.57 20.36C13.3655 20.5656 13.1225 20.7287 12.8547 20.8401C12.587 20.9514 12.2999 21.0087 12.01 21.0087C11.72 21.0087 11.4329 20.9514 11.1652 20.8401C10.8975 20.7287 10.6544 20.5656 10.45 20.36L9.74997 19.66C9.33806 19.2504 8.78087 19.0203 8.19997 19.02H7.19997C6.6165 19.02 6.05692 18.7882 5.64434 18.3756C5.23176 17.963 4.99997 17.4034 4.99997 16.82V15.82C4.99964 15.2391 4.76957 14.6819 4.35997 14.27L3.65997 13.57C3.45437 13.3655 3.29121 13.1225 3.17988 12.8547C3.06855 12.587 3.01123 12.2999 3.01123 12.01C3.01123 11.72 3.06855 11.4329 3.17988 11.1652C3.29121 10.8975 3.45437 10.6544 3.65997 10.45L4.35997 9.74997C4.76957 9.33806 4.99964 8.78087 4.99997 8.19997V7.19997" stroke="#21272A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M9 12L11 14L15 10" stroke="#21272A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    </g>
                                    <defs>
                                    <clipPath id="clip0_108_13759">
                                    <rect width="24" height="24" fill="white"/>
                                    </clipPath>
                                    </defs>
                                </svg>
                            </span>

                            <div className={style.textItem}>
                                <h1 className='font-criteria'>Nova franquia Vendida</h1>
                                <p>Novo açai no grau em Teresina, Piauí</p>
                            </div>
                        </article>

                        {/* Item 1 */}
                        <article className={style.item}>
                            <img src="./images/franqueado5.jpg" alt="Imagem Franqueado" />
                            <span className={style.topIcon}></span>

                            <div className={style.textItem}>
                                <span>NEW</span>
                                <p>Picos, Piauí</p>
                            </div>
                        </article>

                        {/* Item 3 */}
                        <article className={style.item}>
                            <img src="./images/franqueado2.jpg" alt="Imagem Franqueado" />
                            <span className={style.topIcon}></span>

                            <div className={style.textItem}>
                                <span>NEW</span>
                                <p>Xique-Xique, Bahía</p>
                            </div>
                        </article>

                        {/* Item 4 */}
                        <article className={style.item}>
                            <img src="./images/franqueado3.jpg" alt="Imagem Franqueado" />
                            <span className={style.topIcon}></span>

                            <div className={style.textItem}>
                                <span>NEW</span>
                                <p>Teresina, Piauí</p>
                            </div>
                        </article>
                    </div>

                    {/* kipsList */}
                    <ul className={style.kpisList}>
                        {/* Kpi */}
                        <li className={style.kpi}>
                            <span className={style.areaIcon}>
                                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_404_65)">
                                        <path d="M24.0007 5.33301H8.00065C6.52789 5.33301 5.33398 6.52692 5.33398 7.99967V23.9997C5.33398 25.4724 6.52789 26.6663 8.00065 26.6663H24.0007C25.4734 26.6663 26.6673 25.4724 26.6673 23.9997V7.99967C26.6673 6.52692 25.4734 5.33301 24.0007 5.33301Z" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M5.33398 10.667H26.6673" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M26.6673 16H5.33398" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M5.33398 21.333H26.6673" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M12 5.33301V10.6663" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M18.666 10.667V16.0003" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M10.666 16V21.3333" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M21.334 16V21.3333" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M14.666 21.333V26.6663" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_404_65">
                                            <rect width="32" height="32" fill="white" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </span>
                            <h3 className='font-versus-medium'>+ 23</h3>
                            <h4 className='font-versus-medium'>novas franquias</h4>
                        </li>

                        {/* Kpi */}
                        <li className={style.kpi}>
                            <span className={style.areaIcon}>
                                <svg width="33" height="33" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_402_223)">
                                        <path d="M24.75 28.875V9.625" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M12.375 20.625L16.5 16.5L20.625 20.625" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M20.625 13.75L24.75 9.625L28.875 13.75" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M4.125 28.875H28.875" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M16.5 28.875V16.5" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M4.125 8.25L8.25 4.125L12.375 8.25" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M8.25 28.875V4.125" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_402_223">
                                            <rect width="33" height="33" fill="white" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </span>
                            <h3 className='font-versus-medium'>+ 100</h3>
                            <h4 className='font-versus-medium'>novos calaboradores</h4>
                        </li>

                        {/* Kpi */}
                        <li className={style.kpi}>
                            <span className={style.areaIcon}>
                                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_402_215)">
                                        <path d="M21.3327 12C25.0146 12 27.9993 10.2091 27.9993 8C27.9993 5.79086 25.0146 4 21.3327 4C17.6508 4 14.666 5.79086 14.666 8C14.666 10.2091 17.6508 12 21.3327 12Z" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M14.666 8V13.3333C14.666 15.5427 17.6513 17.3333 21.3327 17.3333C25.014 17.3333 27.9993 15.5427 27.9993 13.3333V8" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M14.666 13.333V18.6663C14.666 20.8757 17.6513 22.6663 21.3327 22.6663C25.014 22.6663 27.9993 20.8757 27.9993 18.6663V13.333" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M14.666 18.667V24.0003C14.666 26.2097 17.6513 28.0003 21.3327 28.0003C25.014 28.0003 27.9993 26.2097 27.9993 24.0003V18.667" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M9.33333 12H6C5.46957 12 4.96086 12.2107 4.58579 12.5858C4.21071 12.9609 4 13.4696 4 14C4 14.5304 4.21071 15.0391 4.58579 15.4142C4.96086 15.7893 5.46957 16 6 16H7.33333C7.86377 16 8.37247 16.2107 8.74755 16.5858C9.12262 16.9609 9.33333 17.4696 9.33333 18C9.33333 18.5304 9.12262 19.0391 8.74755 19.4142C8.37247 19.7893 7.86377 20 7.33333 20H4" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M6.66602 10.667V12.0003M6.66602 20.0003V21.3337V20.0003Z" stroke="#7F5CE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_402_215">
                                            <rect width="32" height="32" fill="white" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </span>
                            <h3 className='font-versus-medium'>+ 1kK</h3>
                            <h4 className='font-versus-medium'>Faturamento</h4>
                        </li>
                    </ul>
                </div>

                {/* Right Area */}
                <div className={style.rightArea}>
                    <h2 className={`${style.titleSection} font-versus-medium`}>
                        <b className='font-versus-bold'>Bem vindo,</b>
                        <br />
                        Faça o login para acessar a plataforma
                    </h2>

                    {/* Form Login */}
                    <form onSubmit={submit}>
                        {/* area input */}
                        <div className={style.areaInput}>
                            <label className='font-criteria' htmlFor="">Usuário</label>
                            <input id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                placeholder='Digite seu usuário'
                                autoComplete="username"
                                isFocused={true}
                                onChange={(e) => setData('email', e.target.value)}
                            />
                            <InputError message={errors.email} className="mt-2" />
                        </div>

                        {/* area input */}
                        <div className={`${style.areaInput} ${style.second}`}>
                            <label className='font-criteria' htmlFor="">Senha</label>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                placeholder='*******'
                                autoComplete="current-password"
                                onChange={(e) => setData('password', e.target.value)}
                            />
                            <InputError message={errors.password} className="mt-2" />
                        </div>

                        {/* Remember Me */}
                        <div className={style.remeberMe}>
                            <input 
                            type="checkbox" 
                            name="remember"
                            id=""
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                             />
                            Lembrar de mim
                        </div>

                        {/* Buttons Area */}
                        <div className={style.buttonsArea}>
                            <a className={style.forgetPassword} href="">Esqueceu a senha?</a>

                            <button className={`${style.sendButton} font-criteria`} disabled={processing}>
                                Entrar

                                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_206_140)">
                                        <path d="M15.8476 6.36441C15.8476 5.81198 15.399 5.36341 14.8466 5.36341L7.77552 5.36341C7.22309 5.36341 6.77452 5.81198 6.77452 6.36441C6.77452 6.91684 7.22309 7.36541 7.77552 7.36541L12.4358 7.3632L5.65641 14.1426C5.26529 14.5337 5.26529 15.1657 5.65641 15.5568C6.04753 15.9479 6.6795 15.9479 7.07062 15.5568L13.8478 8.77962L13.85 13.4355C13.85 13.9879 14.2986 14.4365 14.851 14.4365C15.4034 14.4365 15.852 13.9879 15.852 13.4355L15.852 6.36441H15.8476Z" fill="white" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_206_140">
                                            <rect width="14" height="16" fill="white" transform="translate(0 9.90039) rotate(-45)" />
                                        </clipPath>
                                    </defs>
                                </svg>

                            </button>
                        </div>
                    </form>
                </div>

            </div>
        </section>
    )
}