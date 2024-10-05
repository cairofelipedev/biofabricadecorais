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

                    {/* Counter */}
                    {/* <div className={`${style.counter} ${style.second}`}>
                        03
                    </div> */}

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

                        {/* Numbers */}
                        <div className={style.numbers}>
                            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_138_1005)">
                                <path d="M14 17.5001H6.41667C5.64312 17.5001 4.90125 17.1928 4.35427 16.6458C3.80729 16.0988 3.5 15.357 3.5 14.5834C3.5 13.8099 3.80729 13.068 4.35427 12.521C4.90125 11.974 5.64312 11.6667 6.41667 11.6667H7" stroke="#21272A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M17.5003 14V21.5833C17.5003 22.3569 17.193 23.0987 16.6461 23.6457C16.0991 24.1927 15.3572 24.5 14.5837 24.5C13.8101 24.5 13.0682 24.1927 12.5213 23.6457C11.9743 23.0987 11.667 22.3569 11.667 21.5833V21" stroke="#21272A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M14 10.5H21.5833C22.3569 10.5 23.0987 10.8073 23.6457 11.3543C24.1927 11.9013 24.5 12.6431 24.5 13.4167C24.5 14.1902 24.1927 14.9321 23.6457 15.4791C23.0987 16.026 22.3569 16.3333 21.5833 16.3333H21" stroke="#21272A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M10.5 14V6.41667C10.5 5.64312 10.8073 4.90125 11.3543 4.35427C11.9013 3.80729 12.6431 3.5 13.4167 3.5C14.1902 3.5 14.9321 3.80729 15.4791 4.35427C16.026 4.90125 16.3333 5.64312 16.3333 6.41667V7" stroke="#21272A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </g>
                                <defs>
                                <clipPath id="clip0_138_1005">
                                <rect width="28" height="28" fill="white"/>
                                </clipPath>
                                </defs>
                            </svg>
                            <h3><b>+</b> 2.000</h3>
                            <p>Corais plantados</p>
                        </div>

                        {/* Numbers */}
                        <div className={style.numbers}>
                            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_141_1101)">
                                <path d="M3.48456 11.6994C3.47481 10.469 3.85438 9.26698 4.569 8.26531C5.28361 7.26364 6.29667 6.51359 7.46329 6.12243C8.62992 5.73127 9.89035 5.71903 11.0644 6.08746C12.2384 6.45589 13.2658 7.18612 13.9997 8.17372C14.4822 7.53208 15.0919 6.99693 15.7907 6.60176C16.4895 6.20659 17.2623 5.95991 18.0608 5.87716C18.8593 5.79441 19.6663 5.87737 20.4313 6.12084C21.1963 6.36432 21.9028 6.76307 22.5065 7.29214C23.1103 7.82121 23.5984 8.46922 23.9402 9.19559C24.282 9.92197 24.4703 10.7111 24.4931 11.5135C24.5159 12.316 24.3729 13.1145 24.0729 13.8592C23.7729 14.6038 23.3225 15.2785 22.7497 15.8411M22.7497 15.8341L13.9997 24.5001L10.6211 21.1541L22.7497 15.8341Z" stroke="#21272A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M3.5 15.1667H5.83333L8.16667 18.6667L10.5 11.6667L11.6667 15.1667H15.1667" stroke="#21272A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </g>
                                <defs>
                                <clipPath id="clip0_141_1101">
                                <rect width="28" height="28" fill="white"/>
                                </clipPath>
                                </defs>
                            </svg>

                            <h3><b>+</b> 500</h3>
                            <p>Corais manejados</p>
                        </div>

                        {/* Numbers */}
                        <div className={style.numbers}>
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

                            <h3><b>+</b> 10M</h3>
                            <p>Pessoas impactadas</p>
                        </div>
                    </div>
                </div>
            </section >
        </>
    );
}