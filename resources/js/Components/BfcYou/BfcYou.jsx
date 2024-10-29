import style from './Bfcyou.module.css'

export default function SectionServicos() {
    return (
        <>
            <div className={`${style.heroTextArea} mx-auto max-w-5xl`}>
                <h1>BFC e Você</h1>
                <p>
                    Linha de produtos destinada a aproximar a Biofábrica de Corais de entusiastas da startup e do seu propósito.
                </p>
                <p>
                    Possui 3 categorias de produtos, a primeira corresponde a linha de vestuários da Biofábrica e acessórios,  enquanto a segunda e terceira categoria, correspondem a nossa colaboração com artistas e artesãos engajados na causa ambiental, onde oferecemos obras exclusivas produzidas pelos mesmos.
                </p>
                <p>
                    Nesta jornada buscamos transcender as fronteiras do presencial e da arte, ligando pessoas em diferentes localidades com o trabalho de restauração ambiental promovido pela Biofábrica de Corais.
                </p>
                <p>
                    Neste programa, a criatividade se transforma em um poderoso instrumento para apoiar e proteger os corais e algumas de suas sutilezas, são demonstradas através das peças produzidas pela nossa equipe e nossos parceiros.
                </p>
            </div>
        </>
    );
}