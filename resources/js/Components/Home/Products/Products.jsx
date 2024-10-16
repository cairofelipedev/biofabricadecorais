import { useRef } from 'react';
import style from './Products.module.scss'
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Products() {

    // Container 1
    const container = useRef()
    const { scrollYProgress } = useScroll ({
        target: container,
        offset: ['start end', 'end start']
    })

    const topFloatingSm = useTransform(scrollYProgress, [0, 1], [-140, -320])
    const topFloatingLg = useTransform(scrollYProgress, [0, 1], [-80, -240])
    const topFloatingX = useTransform(scrollYProgress, [0, 1], [200, -240])
    const topFloatingXL = useTransform(scrollYProgress, [0, 1], [300, -240])
    const topFloatingFive = useTransform(scrollYProgress, [0, 1], [800, -240])
    const topFloatingSix = useTransform(scrollYProgress, [0, 1], [900, -100])

    return (
        <>

            <section className={`${style.container}`} ref={container}>
                
                <div className={style.containerLine}>
                    <svg className={style.line} width="1920" height="1111" viewBox="0 0 1920 1111" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M-1 1C103.5 11.6667 301.2 93 256 333C210.8 573 327.5 666 391.5 682.5C627.5 712.833 1092.1 822.2 1062.5 1017C1032.9 1211.8 1623.83 1056.5 1923 954.5" stroke="#35bbed"/>
                    </svg>
                </div>

                <div className={style.containerLine2}>
                    <svg className={style.line} width="1920" height="1111" viewBox="0 0 1920 1111" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M-1 1C103.5 11.6667 301.2 93 256 333C210.8 573 327.5 666 391.5 682.5C627.5 712.833 1092.1 822.2 1062.5 1017C1032.9 1211.8 1623.83 1056.5 1923 954.5" stroke="#DDE4EF"/>
                    </svg>
                </div>

                {/* Content Area */}
                <div className={style.contentArea}>

                    {/* Section Title */}
                    <h2 className={style.sectionTitle}>Nossa missão é salvar os <br /> corais brasileiros</h2>
                    <p className={style.subTitle}>Já são <span>1.200 mudas</span>  em cultivo. Nossa meta é <br />chegar a <span>6.000</span> até o fim de 2023.</p>

                    {/* Numbers Area */}
                    <div className={style.numbersArea}>
                        {/* Images Floating */}
                        <motion.img 
                            className={`${style.floatingImage} ${style.first}`} 
                            src="./floatingImage4.png" alt="Image Floating" 
                            scrollYProgress={scrollYProgress}
                            style={{top: topFloatingSm}}
                        />
                        <motion.img 
                            className={`${style.floatingImage} ${style.second}`} 
                            src="./floatingImage5.png" alt="Image Floating" 
                            scrollYProgress={scrollYProgress}
                            style={{top: topFloatingLg}}
                        />
                        <motion.img 
                            className={`${style.floatingImage} ${style.third}`} 
                            src="./floatingImage6.png" alt="Image Floating"
                            scrollYProgress={scrollYProgress}
                            style={{top: topFloatingX}} 
                        />
                        <motion.img 
                            className={`${style.floatingImage} ${style.fouth}`} 
                            src="./floatingImage7.png" alt="Image Floating" 
                            scrollYProgress={scrollYProgress}
                            style={{top: topFloatingXL}}
                        />
                        <motion.img 
                            className={`${style.floatingImage} ${style.five}`} 
                            src="./floatingImage7.png" alt="Image Floating" 
                            scrollYProgress={scrollYProgress}
                            style={{top: topFloatingFive}}
                        />
                        <motion.img 
                            className={`${style.floatingImage} ${style.six}`} 
                            src="./floatingImage7.png" alt="Image Floating" 
                            scrollYProgress={scrollYProgress}
                            style={{top: topFloatingSix}}
                        />

                        {/* Numbers */}
                        <div className={style.numbers}>
                            <div className={style.iconArea}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M57.7 193l9.4 16.4c8.3 14.5 21.9 25.2 38 29.8L163 255.7c17.2 4.9 29 20.6 29 38.5l0 39.9c0 11 6.2 21 16 25.9s16 14.9 16 25.9l0 39c0 15.6 14.9 26.9 29.9 22.6c16.1-4.6 28.6-17.5 32.7-33.8l2.8-11.2c4.2-16.9 15.2-31.4 30.3-40l8.1-4.6c15-8.5 24.2-24.5 24.2-41.7l0-8.3c0-12.7-5.1-24.9-14.1-33.9l-3.9-3.9c-9-9-21.2-14.1-33.9-14.1L257 256c-11.1 0-22.1-2.9-31.8-8.4l-34.5-19.7c-4.3-2.5-7.6-6.5-9.2-11.2c-3.2-9.6 1.1-20 10.2-24.5l5.9-3c6.6-3.3 14.3-3.9 21.3-1.5l23.2 7.7c8.2 2.7 17.2-.4 21.9-7.5c4.7-7 4.2-16.3-1.2-22.8l-13.6-16.3c-10-12-9.9-29.5 .3-41.3l15.7-18.3c8.8-10.3 10.2-25 3.5-36.7l-2.4-4.2c-3.5-.2-6.9-.3-10.4-.3C163.1 48 84.4 108.9 57.7 193zM464 256c0-36.8-9.6-71.4-26.4-101.5L412 164.8c-15.7 6.3-23.8 23.8-18.5 39.8l16.9 50.7c3.5 10.4 12 18.3 22.6 20.9l29.1 7.3c1.2-9 1.8-18.2 1.8-27.5zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256z"/></svg>
                            </div>
                            <h3><b>+</b> 2.000</h3>
                            <p>3 territórios de atuação</p>
                        </div>

                        {/* Numbers */}
                        <div className={style.numbers}>
                            <div className={style.iconArea}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M304 240l0-223.4c0-9 7-16.6 16-16.6C443.7 0 544 100.3 544 224c0 9-7.6 16-16.6 16L304 240zM32 272C32 150.7 122.1 50.3 239 34.3c9.2-1.3 17 6.1 17 15.4L256 288 412.5 444.5c6.7 6.7 6.2 17.7-1.5 23.1C371.8 495.6 323.8 512 272 512C139.5 512 32 404.6 32 272zm526.4 16c9.3 0 16.6 7.8 15.4 17c-7.7 55.9-34.6 105.6-73.9 142.3c-6 5.6-15.4 5.2-21.2-.7L320 288l238.4 0z"/></svg>
                            </div>

                            <h3><b>+</b> 500</h3>
                            <p>Foco de atuação a partir de 3 áreas: restauração, Engajamento e PDI</p>
                        </div>

                        {/* Numbers */}
                        <div className={style.numbers}>
                            <div className={style.iconArea}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"><path d="M323.4 85.2l-96.8 78.4c-16.1 13-19.2 36.4-7 53.1c12.9 17.8 38 21.3 55.3 7.8l99.3-77.2c7-5.4 17-4.2 22.5 2.8s4.2 17-2.8 22.5l-20.9 16.2L512 316.8 512 128l-.7 0-3.9-2.5L434.8 79c-15.3-9.8-33.2-15-51.4-15c-21.8 0-43 7.5-60 21.2zm22.8 124.4l-51.7 40.2C263 274.4 217.3 268 193.7 235.6c-22.2-30.5-16.6-73.1 12.7-96.8l83.2-67.3c-11.6-4.9-24.1-7.4-36.8-7.4C234 64 215.7 69.6 200 80l-72 48 0 224 28.2 0 91.4 83.4c19.6 17.9 49.9 16.5 67.8-3.1c5.5-6.1 9.2-13.2 11.1-20.6l17 15.6c19.5 17.9 49.9 16.6 67.8-2.9c4.5-4.9 7.8-10.6 9.9-16.5c19.4 13 45.8 10.3 62.1-7.5c17.9-19.5 16.6-49.9-2.9-67.8l-134.2-123zM16 128c-8.8 0-16 7.2-16 16L0 352c0 17.7 14.3 32 32 32l32 0c17.7 0 32-14.3 32-32l0-224-80 0zM48 320a16 16 0 1 1 0 32 16 16 0 1 1 0-32zM544 128l0 224c0 17.7 14.3 32 32 32l32 0c17.7 0 32-14.3 32-32l0-208c0-8.8-7.2-16-16-16l-80 0zm32 208a16 16 0 1 1 32 0 16 16 0 1 1 -32 0z"/></svg>
                            </div>

                            <h3><b>+</b> 10M</h3>
                            <p>Mais de 20 parcerias estabelecidas</p>
                        </div>

                        {/* Numbers */}
                        <div className={style.numbers}>
                            <div className={style.iconArea}>
                                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_141_1083)">
                                    <path d="M4.66667 8.16675H18.6667C18.9761 8.16675 19.2728 8.28966 19.4916 8.50846C19.7104 8.72725 19.8333 9.024 19.8333 9.33341V14.5834C19.8333 15.357 19.526 16.0988 18.9791 16.6458C18.4321 17.1928 17.6902 17.5001 16.9167 17.5001H16.3333C15.7145 17.5001 15.121 17.2542 14.6834 16.8167C14.2458 16.3791 14 15.7856 14 15.1667C14 14.5479 13.7542 13.9544 13.3166 13.5168C12.879 13.0792 12.2855 12.8334 11.6667 12.8334C11.0478 12.8334 10.4543 13.0792 10.0168 13.5168C9.57917 13.9544 9.33333 14.5479 9.33333 15.1667C9.33333 15.7856 9.0875 16.3791 8.64992 16.8167C8.21233 17.2542 7.61884 17.5001 7 17.5001H6.41667C5.64312 17.5001 4.90125 17.1928 4.35427 16.6458C3.80729 16.0988 3.5 15.357 3.5 14.5834V9.33341C3.5 9.024 3.62292 8.72725 3.84171 8.50846C4.0605 8.28966 4.35725 8.16675 4.66667 8.16675V8.16675Z" stroke="#21272A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M11.667 19.8334C11.667 20.4523 11.9128 21.0457 12.3504 21.4833C12.788 21.9209 13.3815 22.1667 14.0003 22.1667H18.0837C19.7855 22.1667 21.4176 21.4907 22.6209 20.2873C23.8243 19.084 24.5003 17.4519 24.5003 15.7501V4.66675" stroke="#21272A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    </g>
                                    <defs>
                                    <clipPath id="clip0_141_1083">
                                    <rect width="28" height="28" fill="white"/>
                                    </clipPath>
                                    </defs>
                                </svg>
                            </div>

                            <h3><b>+</b> 10M</h3>
                            <p>Mais de 5000 corais manejados até 2023.</p>
                        </div>

                        {/* Numbers */}
                        <div className={style.numbers}>
                            <div className={style.iconArea}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zm-312 8l0 64c0 13.3 10.7 24 24 24s24-10.7 24-24l0-64c0-13.3-10.7-24-24-24s-24 10.7-24 24zm80-96l0 160c0 13.3 10.7 24 24 24s24-10.7 24-24l0-160c0-13.3-10.7-24-24-24s-24 10.7-24 24zm80 64l0 96c0 13.3 10.7 24 24 24s24-10.7 24-24l0-96c0-13.3-10.7-24-24-24s-24 10.7-24 24z"/></svg>
                            </div>

                            <h3><b>+</b> 10M</h3>
                            <p>Dados produzidos auditáveis</p>
                        </div>

                        {/* Numbers */}
                        <div className={style.numbers}>
                            <div className={style.iconArea}>
                                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_141_1083)">
                                    <path d="M4.66667 8.16675H18.6667C18.9761 8.16675 19.2728 8.28966 19.4916 8.50846C19.7104 8.72725 19.8333 9.024 19.8333 9.33341V14.5834C19.8333 15.357 19.526 16.0988 18.9791 16.6458C18.4321 17.1928 17.6902 17.5001 16.9167 17.5001H16.3333C15.7145 17.5001 15.121 17.2542 14.6834 16.8167C14.2458 16.3791 14 15.7856 14 15.1667C14 14.5479 13.7542 13.9544 13.3166 13.5168C12.879 13.0792 12.2855 12.8334 11.6667 12.8334C11.0478 12.8334 10.4543 13.0792 10.0168 13.5168C9.57917 13.9544 9.33333 14.5479 9.33333 15.1667C9.33333 15.7856 9.0875 16.3791 8.64992 16.8167C8.21233 17.2542 7.61884 17.5001 7 17.5001H6.41667C5.64312 17.5001 4.90125 17.1928 4.35427 16.6458C3.80729 16.0988 3.5 15.357 3.5 14.5834V9.33341C3.5 9.024 3.62292 8.72725 3.84171 8.50846C4.0605 8.28966 4.35725 8.16675 4.66667 8.16675V8.16675Z" stroke="#21272A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M11.667 19.8334C11.667 20.4523 11.9128 21.0457 12.3504 21.4833C12.788 21.9209 13.3815 22.1667 14.0003 22.1667H18.0837C19.7855 22.1667 21.4176 21.4907 22.6209 20.2873C23.8243 19.084 24.5003 17.4519 24.5003 15.7501V4.66675" stroke="#21272A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    </g>
                                    <defs>
                                    <clipPath id="clip0_141_1083">
                                    <rect width="28" height="28" fill="white"/>
                                    </clipPath>
                                    </defs>
                                </svg>
                            </div>

                            <h3><b>+</b> 10M</h3>
                            <p>3 espécies trabalhadas.</p>
                        </div>

                        {/* Numbers */}
                        <div className={style.numbers}>
                            <div className={style.iconArea}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"><path d="M72 88a56 56 0 1 1 112 0A56 56 0 1 1 72 88zM64 245.7C54 256.9 48 271.8 48 288s6 31.1 16 42.3l0-84.7zm144.4-49.3C178.7 222.7 160 261.2 160 304c0 34.3 12 65.8 32 90.5l0 21.5c0 17.7-14.3 32-32 32l-64 0c-17.7 0-32-14.3-32-32l0-26.8C26.2 371.2 0 332.7 0 288c0-61.9 50.1-112 112-112l32 0c24 0 46.2 7.5 64.4 20.3zM448 416l0-21.5c20-24.7 32-56.2 32-90.5c0-42.8-18.7-81.3-48.4-107.7C449.8 183.5 472 176 496 176l32 0c61.9 0 112 50.1 112 112c0 44.7-26.2 83.2-64 101.2l0 26.8c0 17.7-14.3 32-32 32l-64 0c-17.7 0-32-14.3-32-32zm8-328a56 56 0 1 1 112 0A56 56 0 1 1 456 88zM576 245.7l0 84.7c10-11.3 16-26.1 16-42.3s-6-31.1-16-42.3zM320 32a64 64 0 1 1 0 128 64 64 0 1 1 0-128zM240 304c0 16.2 6 31 16 42.3l0-84.7c-10 11.3-16 26.1-16 42.3zm144-42.3l0 84.7c10-11.3 16-26.1 16-42.3s-6-31.1-16-42.3zM448 304c0 44.7-26.2 83.2-64 101.2l0 42.8c0 17.7-14.3 32-32 32l-64 0c-17.7 0-32-14.3-32-32l0-42.8c-37.8-18-64-56.5-64-101.2c0-61.9 50.1-112 112-112l32 0c61.9 0 112 50.1 112 112z"/></svg>
                            </div>

                            <h3><b>+</b> 10M</h3>
                            <p>Mais de 1000 beneficiários.</p>
                        </div>

                        {/* Numbers */}
                        <div className={style.numbers}>
                            <div className={style.iconArea}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M96 96c0-35.3 28.7-64 64-64l288 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L80 480c-44.2 0-80-35.8-80-80L0 128c0-17.7 14.3-32 32-32s32 14.3 32 32l0 272c0 8.8 7.2 16 16 16s16-7.2 16-16L96 96zm64 24l0 80c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24l0-80c0-13.3-10.7-24-24-24L184 96c-13.3 0-24 10.7-24 24zm208-8c0 8.8 7.2 16 16 16l48 0c8.8 0 16-7.2 16-16s-7.2-16-16-16l-48 0c-8.8 0-16 7.2-16 16zm0 96c0 8.8 7.2 16 16 16l48 0c8.8 0 16-7.2 16-16s-7.2-16-16-16l-48 0c-8.8 0-16 7.2-16 16zM160 304c0 8.8 7.2 16 16 16l256 0c8.8 0 16-7.2 16-16s-7.2-16-16-16l-256 0c-8.8 0-16 7.2-16 16zm0 96c0 8.8 7.2 16 16 16l256 0c8.8 0 16-7.2 16-16s-7.2-16-16-16l-256 0c-8.8 0-16 7.2-16 16z"/></svg>
                            </div>

                            <h3><b>+</b> 10M</h3>
                            <p>Mais de 200 veiculações na mídia digital e tradicional</p>
                        </div>

                        {/* Numbers */}
                        <div className={style.numbers}>
                            <div className={style.iconArea}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512"><path d="M144 0a80 80 0 1 1 0 160A80 80 0 1 1 144 0zM512 0a80 80 0 1 1 0 160A80 80 0 1 1 512 0zM0 298.7C0 239.8 47.8 192 106.7 192l42.7 0c15.9 0 31 3.5 44.6 9.7c-1.3 7.2-1.9 14.7-1.9 22.3c0 38.2 16.8 72.5 43.3 96c-.2 0-.4 0-.7 0L21.3 320C9.6 320 0 310.4 0 298.7zM405.3 320c-.2 0-.4 0-.7 0c26.6-23.5 43.3-57.8 43.3-96c0-7.6-.7-15-1.9-22.3c13.6-6.3 28.7-9.7 44.6-9.7l42.7 0C592.2 192 640 239.8 640 298.7c0 11.8-9.6 21.3-21.3 21.3l-213.3 0zM224 224a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zM128 485.3C128 411.7 187.7 352 261.3 352l117.3 0C452.3 352 512 411.7 512 485.3c0 14.7-11.9 26.7-26.7 26.7l-330.7 0c-14.7 0-26.7-11.9-26.7-26.7z"/></svg>
                            </div>

                            <h3><b>+</b> 10M</h3>
                            <p>Mais de 10.000.000 de pessoas impactadas em 2023.</p>
                        </div>

                        {/* Numbers */}
                        <div className={style.numbers}>
                            <div className={style.iconArea}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path d="M64 0C28.7 0 0 28.7 0 64L0 448c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-384c0-35.3-28.7-64-64-64L64 0zM96 64l192 0c17.7 0 32 14.3 32 32l0 32c0 17.7-14.3 32-32 32L96 160c-17.7 0-32-14.3-32-32l0-32c0-17.7 14.3-32 32-32zm32 160a32 32 0 1 1 -64 0 32 32 0 1 1 64 0zM96 352a32 32 0 1 1 0-64 32 32 0 1 1 0 64zM64 416c0-17.7 14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32zM192 256a32 32 0 1 1 0-64 32 32 0 1 1 0 64zm32 64a32 32 0 1 1 -64 0 32 32 0 1 1 64 0zm64-64a32 32 0 1 1 0-64 32 32 0 1 1 0 64zm32 64a32 32 0 1 1 -64 0 32 32 0 1 1 64 0zM288 448a32 32 0 1 1 0-64 32 32 0 1 1 0 64z"/></svg>
                            </div>

                            <h3><b>+</b> 10M</h3>
                            <p>Retorno em mídia espontânea até 20 vezes maior que o valor investido na parceria</p>
                        </div>
                    </div>
                </div>
            </section >
        </>
    );
}