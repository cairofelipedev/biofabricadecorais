import React, { useState, useEffect, useRef } from "react";
import { BsArrowUpRightCircle } from "react-icons/bs";

function AsNavFor() {
    const [nav1, setNav1] = useState(null);
    const [nav2, setNav2] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0); // Estado para armazenar o índice ativo
    let sliderRef1 = useRef(null);
    let sliderRef2 = useRef(null);

    useEffect(() => {
        setNav1(sliderRef1);
        setNav2(sliderRef2);
    }, []);

    const handleBeforeChange = (oldIndex, newIndex) => {
        setActiveIndex(newIndex); // Atualiza o índice ativo ao mudar de slide
    };

    const handleClick = (index) => {
        setActiveIndex(index); // Atualiza o índice ativo ao clicar em um slide
        sliderRef1.slickGoTo(index); // Navega para o slide correspondente em Slider 1
    };

    return (
        <div className="bg-white pt-16 pb-20 lg:px-0 px-3">
            <div className="3xl:max-w-screen-2xl max-w-screen-xl mx-auto mt-3">
                <div className="mx-auto grid gap-6 md:w-3/4 lg:w-full lg:grid-cols-4 mt-10">
                    <div className="rounded-2xl px-5 py-2 sm:px-12 lg:px-8 lg:mt-6 bg-red-400">
                        <div className="h-44">
                            <h3 className="text-2xl text-gray-800">
                                Açaí Tradicional
                            </h3>
                        </div>
                        <div className="mx-auto grid gap-6 md:w-3/4 lg:w-full lg:grid-cols-2">
                            <div className="mb-5 text-red-400">
                                <BsArrowUpRightCircle
                                    size={42}
                                    className="bg-white rounded-full"
                                />
                            </div>
                            <img
                                src="/flexibilidade/Unidade_FINAL.jpg"
                                alt="Vercel Logo"
                                className="mx-auto rounded-md"
                            />
                        </div>
                    </div>
                    <div className="rounded-2xl px-5 py-2 sm:px-12 lg:px-8 lg:mt-6 bg-rose-400">
                        <div className="h-44">
                            <h3 className="text-2xl text-gray-800">
                                Linhas de Cremes
                            </h3>
                        </div>
                        <div className="mx-auto grid gap-6 md:w-3/4 lg:w-full lg:grid-cols-2">
                            <div className="mb-5 text-rose-400">
                                <BsArrowUpRightCircle
                                    size={42}
                                    className="bg-white rounded-full"
                                />
                            </div>

                            <img
                                src="/flexibilidade/Selecione_espaco.jpg"
                                alt="Vercel Logo"
                                className="mx-auto rounded-md"
                            />
                        </div>
                    </div>
                    <div className="rounded-2xl px-5 lg:py-3 py-8 sm:px-12 lg:px-8 lg:mt-4 bg-sky-400">
                        <div className="h-44">
                            <h3 className="text-2xl text-gray-800">
                                Linha de Paletas
                            </h3>
                        </div>
                        <div className="mx-auto grid gap-6 md:w-3/4 lg:w-full lg:grid-cols-2">
                            <div className="mb-5 text-sky-400">
                                <BsArrowUpRightCircle
                                    size={42}
                                    className="bg-white rounded-full"
                                />
                            </div>
                            <img
                                src="/escritorio-virtual.jpg"
                                alt="Vercel Logo"
                                className="mx-auto rounded-md"
                            />
                        </div>
                    </div>
                    <div className="rounded-2xl px-5 lg:py-3 py-8 sm:px-12 lg:px-8 lg:mt-4 bg-violet-500">
                        <div className="h-44">
                            <h3 className="text-2xl text-gray-800"></h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AsNavFor;
