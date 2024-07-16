import { BsArrowRight } from "react-icons/bs";
import { BsArrowUp } from "react-icons/bs";
import style from './Footer.module.css'

export default function Footer() {
    return (
        <section className={`${style.container} mx-auto`}>
            {/* logos */}
            <div className={style.logosArea}>
                <img className='w-44 pt-5' src="./logofooter.png" alt="logo" />
            </div>
            <div className="text-center pt-5">
                <h1 className="text-3xl text-white">Biofábrica de corais</h1>
                <p className="text-white">Você pode ajudar a Salvar os oceano junto conosco nesse jornada agora mesmo!</p>
            </div>

            <div className="py-5">
                <form method="/post" action="" class="flex flex-rows items-center justify-center">
                    <div class="flex flex-col gap-y-8 h-12 space-x-2 w-auto">
                        <input type="email" id="email" name="email" required class="bg-transparent border-2 rounded-full py-4 px-6 text-[16px] leading-[22.4px] font-light placeholder:text-white text-white" placeholder="E-mail Address" />
                    </div>
                    <div className="pt-2 pl-2">
                        <button type="submit" class="max-w-[200px] h-auto rounded-full bg-white text-black py-4 px-6">
                            <span class="text-teal-900 font-semibold">Subscribe</span>
                        </button>
                    </div>
                </form>
            </div>

            {/* Area Links */}
            <div className={style.areaLinks}>
                <h2 className='font-criteria font-extrabold'>EXPLORE</h2>
                <ul className={`${style.links} lg:flex`}>
                    {/* Link */}
                    <li>
                        <a href="" className='font-versus-medium inline-block text-white hover:text-blue-400 hover:underline'>
                            Impacto
                        </a>
                    </li>
                    {/* Link */}
                    <li>
                        <a href="" className='font-versus-medium inline-block text-white hover:text-blue-400 hover:underline'>
                            Adote um coral
                        </a>
                    </li>
                    {/* Link */}
                    <li>
                        <a href="" className='font-versus-medium inline-block text-white hover:text-blue-400 hover:underline'>
                            Experiências
                        </a>
                    </li>
                    {/* Link */}
                    <li>
                        <a href="" className='font-versus-medium inline-block text-white hover:text-blue-400 hover:underline'>
                            Parceiras
                        </a>
                    </li>

                    <li>
                        <a href="" className='font-versus-medium inline-block text-white hover:text-blue-400 hover:underline'>
                            Loja
                        </a>
                    </li>
                </ul>
            </div>
            <a className='py-10'>
                <button class="btn-default overflow-hidden relative w-64 bg-blue-500 text-white hover:text-black py-4 px-4 rounded-full font-bold uppercase transition-all duration-100 -- hover:shadow-md border border-stone-100 hover:bg-gradient-to-t hover:from-stone-100 before:to-stone-50 hover:-translate-y-[3px] flex items-center justify-center">
                    <h1 class="relative pr-5">Adote um coral</h1><BsArrowRight />

                </button>
            </a>
            <div className="py-3">
                <div className="border border-white p-5 rounded-full text-white">
                    <BsArrowUp />
                </div>
            </div>
        </section>
    )
}