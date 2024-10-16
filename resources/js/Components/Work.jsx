import { Link } from '@inertiajs/react';
import React from 'react';

const TrabalheConosco = () => {
    return (
        <div className="container mx-auto p-8 pt-40">
            <h1 className="text-4xl font-bold text-center mb-6">Trabalhe Conosco</h1>
            <p className="text-lg text-center mb-8">
                Há diversas maneiras de apoiar a causa da restauração recifal. Identifique qual faz mais sentido para você e venha com a gente lutar pelos corais.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Biovoluntário */}
                <div className="bg-white p-6 shadow-lg rounded-lg">
                    <h2 className="text-2xl font-bold mb-4">Seja um Biovoluntário</h2>
                    <p className="mb-4">
                        Destinado a moradores das localidades onde trabalhamos. Venha fazer a diferença para os corais! Junte-se à BFC e seja um biovoluntário.
                    </p>
                    <Link href="/contato#biovoluntario" className="bg-bfcblue hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full">
                        Seja um Biovoluntário
                    </Link>
                </div>

                {/* Cadastro de Talentos */}
                <div className="bg-white p-6 shadow-lg rounded-lg">
                    <h2 className="text-2xl font-bold mb-4">Cadastro de Talentos</h2>
                    <p className="mb-4">
                        Quer fazer parte do time BFC? Deixe a gente te conhecer melhor. Quem sabe este não é o começo de uma duradoura parceria.
                    </p>
                    <Link href="/contato#talentos" className="bg-bfcblue hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full">
                        Cadastro de Talentos
                    </Link>
                </div>

                {/* Outras Parcerias PF */}
                <div className="bg-white p-6 shadow-lg rounded-lg">
                    <h2 className="text-2xl font-bold mb-4">Parceria Pessoa Física</h2>
                    <p className="mb-4">
                        Há várias formas de se engajar com nosso trabalho. Pode ser via a realização de pesquisas, sensibilização, ou apoio na comercialização dos nossos produtos. Nos mostre o que faz mais sentido para você.
                    </p>
                    <Link href="/contato#pf" className="bg-bfcblue hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded-full">
                        Seja um parcerio
                    </Link>
                </div>

                {/* Outras Parcerias PJ */}
                <div className="bg-white p-6 shadow-lg rounded-lg">
                    <h2 className="text-2xl font-bold mb-4">Parceria Pessoa Jurídica PJ</h2>
                    <p className="mb-4">
                        Identificou uma sinergia entre nossas atividades? Fale conosco.
                    </p>
                    <Link href="/contato#pj" className="bg-bfcblue hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-full">
                        Seja um parcerio
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default TrabalheConosco;
