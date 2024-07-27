import style from './Partnerships.module.scss'
import Footer from "@/Components/Home/Footer/Footer";
import Hero from "@/Components/Home/Hero/Hero";
export default function Partnerships() {



    return (
        <>
        <Hero />
        

        <section className={style.container}>

            <div className={style.textArea}>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/uploads/2022/03/coral-reef-2.svg" alt="Coral" className={style.imgtittle} />
                </div>
                <h1 className={style.title}>Nossas Instituições Incubadoras</h1>
            </div>

            <div className={style.gridContainer}>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/Fundacao-Grupo-Boticario-e1645048706421-768x184.png.webp" alt="Coral" className={`${style.gridItem} ${style.fundacao}`} />
                </div>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/UFPE-269x300.png.webp" alt="Coral" className={style.gridImage} />
                </div>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/wwf-brasil-768x864.jpg.webp" alt="Coral" className={style.gridImage} />
                </div>
            </div>


            <div className={style.textArea}>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/uploads/2022/03/medalhas-01.svg" alt="Coral" className={style.imgtittle} />
                </div>
                <h1 className={style.title}>Patrocinadores Colônia de Coral</h1>
            </div>
            <div className={style.gridContainer2}>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/uploads/2022/03/CNPq_v2017_rgb-300x92.png" alt="Coral" className={`${style.gridItem} ${style.fundacao}`} />
                </div>
            </div>


            <div className={style.textArea}>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/uploads/2022/03/medalhas-02.svg" alt="Coral" className={style.imgtittle} />
                </div>
                <h1 className={style.title}>Patrocinadores Recruta de Coral</h1>
            </div>
            <div className={style.gridContainer2}>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/NEOENERGIA-768x319.jpg.webp" alt="Coral" className={`${style.gridItem} ${style.fundacao}`} />
                </div>
            </div>


            <div className={style.textArea}>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/uploads/2022/03/medalhas-03.svg" alt="Coral" className={style.imgtittle} />
                </div>
                <h1 className={style.title}>Patrocinadores Plânula de Coral</h1>
            </div>
            <div className={style.gridContainer}>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/uploads/2022/02/CAPES-768x711.png" alt="Coral" className={style.gridImage} />
                </div>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/Facepe-300x107.png.webp" alt="Coral" className={style.gridImage} />
                </div>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/11/PgaCVB.png.webp" alt="Coral" className={style.gridImage} />
                </div>
            </div>


            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <div class="text-center mb-4">
                        <h3 class="text-xl font-semibold">Parceiros Institucionais</h3>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className={style.gridItem}>
                            <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/UFPA.jpg.webp" alt="Coral" className={style.gridImage} />
                        </div>
                        <div className={style.gridItem}>
                            <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/UFRPE-Vertical-e1645051619156-183x300.png.webp" alt="Coral" className={style.gridImage} />
                        </div>
                        <div className={style.gridItem}>
                            <img src="https://biofabricadecorais.com/wp-content/uploads/2022/02/USP.webp" alt="Coral" className={style.gridImage} />
                        </div>
                    </div>
                </div>
                <div>
                    <div class="text-center mb-4">
                        <h3 class="text-xl font-semibold">Anuência e Apoio</h3>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className={style.gridItem}>
                            <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/ICMBIO-768x541.png.webp" alt="Coral" className={style.gridImage} />
                        </div>
                        <div className={style.gridItem}>
                            <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/Prefeitura-Municipal-do-Ipojuca-300x300.png.webp" alt="Coral" className={style.gridImage} />
                        </div>
                    </div>
                </div>
            </div>

            <div class="text-center mb-4">
                <h1 className={style.title}>Patrocinadores Recruta de Coral</h1>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/uploads/2022/02/marca-ajpg.webp" alt="Coral" className={style.gridImage} />
                </div>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/Pitch-Biofabrica-de-Corais-768x432.jpg.webp" alt="Coral" className={style.gridImage} />
                </div>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/33943408_1711952938882905_7843080495515566080_n-e1649894874258-768x194.jpg.webp" alt="Coral" className={style.gridImage} />
                </div>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/ITCBIO.png.webp" alt="Coral" className={style.gridImage} />
                </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-5 gap-4">
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/nautilus-lema-236x300.jpeg.webp" alt="Coral" className={style.gridImage} />
                </div>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/02/LABENZ.png.webp" alt="Coral" className={style.gridImage} />
                </div>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/03/GPA.png.webp" alt="Coral" className={style.gridImage} />
                </div>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/03/LABPIER.png.webp" alt="Coral" className={style.gridImage} />
                </div>
                <div className={style.gridItem}>
                    <img src="https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/03/LIM-em-png.png.webp" alt="Coral" className={style.gridImage} />
                </div>
            </div>

            <div class="text-center mb-4">
                <h1 className={style.title}>Patrocinadores Recruta de Coral</h1>
            </div>
            <div className={style.gridItem}>
                <img src="https://biofabricadecorais.com/wp-content/uploads/2022/10/5a3bf4ae48694dbb9835e377307ce7d6.png" alt="Coral" className={style.gridImage} />
            </div>
        </section>
        
        <Footer />
        
        
        </>

    );
}

