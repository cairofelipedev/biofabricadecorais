import style from './AboutCorais.module.css'
export default function AboutCorais() {

    return (
        <section className={style.externalContainer}>
            {/* Gradient Bottom Bar */}
            <div className={style.gradientBottomBar}></div>

            <div className={`max-w-7xl mx-auto flex justify-center items-center  px-2 lg:px-0`}>

                <div className="grid grid-cols-3 gap-16">
                    <div className='py-10 px-16 flex justify-end text-2xl'>
                        <span class='py-36'>01</span>
                    </div>
                    <div>
                        <h1 className={`font-versus-medium text-center py-10 text-4xl`}>O que é a <br></br>Biofábrica de Corais?</h1>
                        <div className='text-center'>
                            <p className='pb-4'>
                                Somos uma startup de biotecnologia e restauração de <br></br>ecossistemas recifais que atua com o foco em gerar <br></br>produtos, processos e serviços que contribuam para a <br></br>restauração e resiliência de corais.
                            </p>
                            <p className='pt-4'>
                                A Biofábrica de Corais desenvolve uma série de atividades <br></br>que envolvem a educação ambiental e a utilização de <br></br>ferramentas biotecnológicas para gerar processos e <br></br>serviços que favoreçam a restauração dos recifes, através <br></br>do cultivo de corais.
                            </p>
                            <a
                                href=""
                                class="py-10 relative inline-flex items-center justify-center leading-normal no-underline pb-1 text-black font-sans font-bold text-sm uppercase hover:text-neutral-700 focus:outline-none focus:ring-inset focus:ring-neutral-500 transition group"
                            >
                                Saiba mais
                                <span
                                    class="absolute bottom-0 left-0 w-full h-0.5 bg-neutral-700 origin-bottom-right transform transition duration-200 ease-out scale-x-0 group-hover:scale-x-100 group-hover:origin-bottom-left"
                                ></span>
                            </a>
                        </div>
                    </div>
                    <div className='py-10'>
                        <img src="./foto-corais.png" alt="foto-corais.png" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
                    <div className='py-10 pl-8'>
                        <img src="./foto-corais.png" alt="foto-corais.png" />
                    </div>
                    <div>
                        <h1 className={`font-versus-medium text-center py-10 text-4xl`}>Por que nosso trabalho é <br></br>importante?</h1>
                        <div className='text-center'>
                            <p className='pb-4'>
                                Somos uma startup de biotecnologia e restauração de <br></br>ecossistemas recifais que atua com o foco em gerar <br></br>produtos, processos e serviços que contribuam para a <br></br>restauração e resiliência de corais.
                            </p>
                            <p className='pt-4'>
                                A Biofábrica de Corais desenvolve uma série de atividades <br></br>que envolvem a educação ambiental e a utilização de <br></br>ferramentas biotecnológicas para gerar processos e <br></br>serviços que favoreçam a restauração dos recifes, através <br></br>do cultivo de corais.
                            </p>
                            <a
                                href=""
                                class="py-10 relative inline-flex items-center justify-center leading-normal no-underline pb-1 text-black font-sans font-bold text-sm uppercase hover:text-neutral-700 focus:outline-none focus:ring-inset focus:ring-neutral-500 transition group"
                            >
                                Saiba mais
                                <span
                                    class="absolute bottom-0 left-0 w-full h-0.5 bg-neutral-700 origin-bottom-right transform transition duration-200 ease-out scale-x-0 group-hover:scale-x-100 group-hover:origin-bottom-left"
                                ></span>
                            </a>
                        </div>
                    </div>
                    <div className='py-10 flex justify-end text-2xl relative'>
                        <span class='absolute inset-x-0 bottom-0 pb-36 pl-16'>02</span>
                    </div>
                </div>
        </section>
    );
}