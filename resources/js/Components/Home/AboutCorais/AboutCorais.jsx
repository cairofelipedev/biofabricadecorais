import style from './AboutCorais.module.css'
export default function AboutCorais() {

    return (
        <section className={style.externalContainer}>
            <div className={`max-w-7xl mx-auto flex justify-center items-center  px-2 lg:px-0`}>
                <div className='py-10 px-24'>
                    <h1 className={`font-versus-medium text-center py-12 text-4xl`}>O que é a <br></br>Biofábrica de Corais?</h1>
                    <div className="grid grid-cols-3 gap-16">
                        <div className='pt-24 flex justify-center text-2xl'>
                            <span class='text-blue-600'>01</span>
                        </div>
                        <div>
                            <div className='text-center'>
                                <p className='pb-4'>
                                    Somos uma startup de biotecnologia e restauração de ecossistemas recifais que atua com o foco em gerar produtos, processos e serviços que contribuam para a restauração e resiliência de corais.
                                </p>
                                <p className='pt-4'>
                                    A Biofábrica de Corais desenvolve uma série de atividades que envolvem a educação ambiental e a utilização de ferramentas biotecnológicas para gerar processos e serviços que favoreçam a restauração dos recifes, através do cultivo de corais.
                                </p>
                                <a
                                    href=""
                                    class="py-10 relative inline-flex items-center justify-center leading-normal no-underline pb-1 text-black font-sans font-bold text-sm uppercase hover:text-blue-600 focus:outline-none focus:ring-inset focus:ring-blue-500 transition group text-blue-600"
                                >
                                    Saiba mais
                                    <span
                                        class="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 origin-bottom-right transform transition duration-200 ease-out scale-x-0 group-hover:scale-x-100 group-hover:origin-bottom-left"
                                    ></span>
                                </a>
                            </div>
                        </div>
                        <div className=''>
                            <img src="./foto01.png" alt="foto01.png" />
                        </div>
                    </div>
                </div>
            </div>
            <div className='py-10 px-24'>
                <h1 className={`font-versus-medium text-center py-12 text-4xl`}>Por que nosso trabalho é <br></br>importante?</h1>
                <div className="grid grid-cols-3 gap-16">
                    <div className=''>
                        <img src="./foto02.png" alt="foto02.png" />
                    </div>
                    <div>
                        <div className='text-center'>
                            <p className='pb-4'>
                                Somos uma startup de biotecnologia e restauração de ecossistemas recifais que atua com o foco em gerar produtos, processos e serviços que contribuam para a restauração e resiliência de corais.
                            </p>
                            <p className='pt-4'>
                                A Biofábrica de Corais desenvolve uma série de atividades que envolvem a educação ambiental e a utilização de ferramentas biotecnológicas para gerar processos e serviços que favoreçam a restauração dos recifes, através do cultivo de corais.
                            </p>
                            <a
                                href=""
                                class="py-10 relative inline-flex items-center justify-center leading-normal no-underline pb-1 text-black font-sans font-bold text-sm uppercase hover:text-blue-600 focus:outline-none focus:ring-inset focus:ring-blue-500 transition group text-blue-600"
                            >
                                Saiba mais
                                <span
                                    class="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 origin-bottom-right transform transition duration-200 ease-out scale-x-0 group-hover:scale-x-100 group-hover:origin-bottom-left"
                                ></span>
                            </a>
                        </div>
                    </div>
                    <div className='pt-24 flex justify-center text-2xl'>
                        <span class='text-blue-600'>02</span>
                    </div>
                </div>
            </div>
        </section>
    );
}