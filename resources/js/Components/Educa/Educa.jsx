import style from './Educa.module.css'

export default function SectionServicos() {
    return (
        <>
            <div className={`${style.heroTextArea} mx-auto max-w-5xl px-[20px]`}>
                <h1>Educa bio</h1>

                <img className='h-[250px] w-[100%] object-cover rounded-[30px] mb-[20px]' src="./educabio.webp" alt="" />
                <p className='text-[#3a3a3a]'>Muita gente ainda não entende o quão conectado sua vida é com o mar. Assim, o principal foco deste programa é oferecer a diferentes públicos a compreensão da cultura oceânica, dos ecossistemas recifais e do trabalho da BFC, por meio de oficinas, palestras, cursos, eventos e afins. 
                </p>
                <p className='text-[#3a3a3a]'>Baseado neste cenário, este programa abrange uma categoria ampla de ações, que engloba atividades de treinamento, capacitação e sensibilização de pessoas. Aplica-se a equipe BFC, parceiros e ao público geral. E algumas categorias de produtos que compõem essa linha são:
                </p>
                <p className='text-[#3a3a3a]'>
                Organização e participação de eventos, produto que corresponde a comercialização de um mix de produtos BFC e pode ser formatado de acordo com as perspectivas de um dado contratante.Palestras BFC, executadas pelo CEO-BFC ou a equipe, onde apresentamos informações singulares sobre o desafio da nossa agenda, nossa missão e informações correlatas sobre cultura oceânica, emergência climática e nosso trabalho.
                </p>
                <p className='text-[#3a3a3a]'>
                Treinamentos, direcionados para a equipe e parceiros operacionais, comerciais e o publico geral. Envolve uma ampla gama de materiais, que envolve desde a segurança em operações turísticas, design de experiências, treinamento dos produtos BFC e introdução ao ambiente recifal. 
                </p>
                <p className='text-[#3a3a3a]'>
                Blitz educativas, envolve uma série de ações com o objetivo de apresentar informações estratégicas sobre os corais a um dado público. Para isso desenvolvemos uma série de ações como o circuito dos corais, oficina dos corais, Jornada dos corais, Estação BFC, entre outras atividades que podem ser moduladas de acordo com o tempo, local, público e idade.
                </p>
                <h2 className='text-[24px] mt-[40px] max-w-[400px] text-center text-[#0049c4] font-semibold'>Gostou? Quer saber mais, entre em contato conosco</h2>
                <a href="" className='bg-[#35bbed] text-[#fff] py-[10px] px-[20px] mt-[10px] font-semibold rounded-[20px]'>Fale Conosco</a>
            </div>
        </>
    );
}