import { BsPlusCircle } from "react-icons/bs";
import { BsThreeDotsVertical } from "react-icons/bs";
import { BsArrowRight } from "react-icons/bs";

export default function HeroAdoptCoral() {
    return (
        <>
            {/* BANNERS AND TEXT */}
            <div className="bg-blue-800">
                <h1 className="text-center text-white text-7xl">01</h1>
                <h1 className="text-center text-white text-xl">Os corais estão em risco</h1>
                <div className="mx-auto max-w-xl pt-2">
                    <h1 className="text-center text-white text-md">Estes corais são os mais atingidos pelo efeito das mudanças climáticas e correm o risco de muito em breve desaparecer da região.</h1>
                </div>
                <div className="flex items-center justify-center flex-col py-4 text-white">
                    <BsPlusCircle size={48} />
                    <BsThreeDotsVertical size={48} />
                </div>
            </div>
            <div className="bg-blue-800">
                <h1 className="text-center text-white text-7xl">02</h1>
                <h1 className="text-center text-white text-xl">Os corais estão em risco</h1>
                <div className="mx-auto max-w-xl pt-2">
                    <h1 className="text-center text-white text-md">Estes corais são os mais atingidos pelo efeito das mudanças climáticas e correm o risco de muito em breve desaparecer da região.</h1>
                </div>
                <div className="flex items-center justify-center flex-col py-4 text-white">
                    <BsPlusCircle size={48} />
                    <BsThreeDotsVertical size={48} />
                </div>
            </div>
            <div className="bg-blue-800">
                <h1 className="text-center text-white text-7xl">03</h1>
                <h1 className="text-center text-white text-xl">Os corais estão em risco</h1>
                <div className="mx-auto max-w-xl pt-2">
                    <h1 className="text-center text-white text-md">Estes corais são os mais atingidos pelo efeito das mudanças climáticas e correm o risco de muito em breve desaparecer da região.</h1>
                </div>
                <div className="flex items-center justify-center flex-col py-4 text-white">
                    <BsPlusCircle size={48} />
                </div>
            </div>

            {/* CARD PRODUCT */}
            <div className="bg-blue-800 py-12">
                <div className="flex items-center justify-center">
                    <img src="./card-page1.png" alt="" className="w-28" />
                </div>
                <div className="flex justify-center items-center py-16">
                    <div className="grid grid-cols-2 gap-12">
                        <div className="bg-white w-full rounded-md">
                            <div className="flex items-center gap-2 py-4 font-bold">
                                <img src="./card-page1.png" alt="" className="px-2" />
                                <h1 className="px-3 text-lg">Adote uma Millepora</h1>
                            </div>
                            <div className="pl-16 mt-2 py-2">
                                <a href="">
                                    <button className="bg-third hover:bg-white hover:text-third text-white rounded-full w-48 h-10 flex justify-center items-center gap-4">Adotar agora <BsArrowRight size={20} />
                                    </button>
                                </a>
                            </div>
                        </div>
                        <div className="bg-white w-full rounded-md">
                            <div className="flex items-center gap-2 py-4 font-bold">
                                <img src="./card-page2.png" alt="" className="px-2" />
                                <h1 className="px-3 text-lg">Adote uma mesa de<br></br>cultivo da Millepora</h1>
                            </div>
                            <div className="pl-16 py-2">
                                <a href="">
                                    <button className="bg-third hover:bg-white hover:text-third text-white rounded-full w-48 h-10 flex justify-center items-center gap-4">Adotar agora <BsArrowRight size={20} />
                                    </button>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* SWIPER TEXT */}
            <div className="bg-blue-800 py-10 px-44">
                <div className="text-start">
                    <div className="flex justify-start items center">
                        <p className="uppercase font-extrabold text-white text-4xl">
                            Adote um coral
                        </p>
                        <div uppercase font-extrabold>
                            <BsArrowRight size={20} className="text-white" />
                        </div>
                    </div>

                    <div className="flex justify-start items center">
                        <p className="uppercase font-extrabold text-white text-3xl">
                            Adote um coral
                        </p>
                        <div uppercase font-extrabold>
                            <BsArrowRight size={20} className="text-white" />
                        </div>
                    </div>

                    <div className="flex justify-start items center">
                        <p className="uppercase font-extrabold text-white text-2xl">
                            Adote um coral
                        </p>
                        <div uppercase font-extrabold>
                            <BsArrowRight size={20} className="text-white" />
                        </div>
                    </div>

                    <div className="flex justify-start items center">
                        <p className="uppercase font-extrabold text-white invadira nidalee">
                            Adote um coral
                        </p>
                        <div uppercase font-extrabold>
                            <BsArrowRight size={20} className="text-white" />
                        </div>
                    </div>

                    <div className="flex justify-start items center">
                        <p className="uppercase font-extrabold text-white">
                            Adote um coral
                        </p>
                        <div uppercase font-extrabold>
                            <BsArrowRight size={20} className="text-white" />
                        </div>
                    </div>

                    <div className="flex justify-start items center">
                        <p className="uppercase font-extrabold text-white">
                            Adote um coral
                        </p>
                        <div uppercase font-extrabold>
                            <BsArrowRight size={20} className="text-white" />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}