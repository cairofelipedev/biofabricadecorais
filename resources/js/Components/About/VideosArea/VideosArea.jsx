import style from './VideosArea.module.scss'

export default function VideoArea({ onePage }) {

    let onePageComponentStyle = ''
    if (onePage) {
        onePageComponentStyle = style.onepage
    }

    return (
        <section className={`${style.container} ${onePageComponentStyle}`}>
            <div className={style.titleArea}>
                <h2>Veja o que nossos parceiros tem a dizer sobre a BFC</h2>
            </div>

            <section className={style.videoContainer}>
                {/* Video Pareceiro 1 */}
                <div className={style.internalArea}>
                    <div className={style.videoArea}>

                        <div className={style.buttonPlay}>
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15 6.76795C16.3333 7.53775 16.3333 9.46225 15 10.2321L3.75 16.7272C2.41667 17.497 0.750001 16.5348 0.750001 14.9952L0.750002 2.00481C0.750002 0.465209 2.41667 -0.497042 3.75 0.272758L15 6.76795Z" fill="#2B4CC5"/>
                            </svg>
                        </div>
                        <video autoPlay muted loop src="./video/novovideo.mp4"></video>
                    </div>
                    <div className={style.areaInfo}>
                        <h2>Parceiro 1</h2>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages</p>
                        <a href="">
                            Assisitr agora
                            <div className={style.areaIcon}>
                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M15 6.76795C16.3333 7.53775 16.3333 9.46225 15 10.2321L3.75 16.7272C2.41667 17.497 0.750001 16.5348 0.750001 14.9952L0.750002 2.00481C0.750002 0.465209 2.41667 -0.497042 3.75 0.272758L15 6.76795Z" fill="#2B4CC5"/>
                                </svg>
                            </div>
                        </a>
                    </div>
                </div>
                
                {/* Video Pareceiro 1 */}
                <div className={style.internalArea}>
                    <div className={style.videoArea}>

                        <div className={style.buttonPlay}>
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15 6.76795C16.3333 7.53775 16.3333 9.46225 15 10.2321L3.75 16.7272C2.41667 17.497 0.750001 16.5348 0.750001 14.9952L0.750002 2.00481C0.750002 0.465209 2.41667 -0.497042 3.75 0.272758L15 6.76795Z" fill="#2B4CC5"/>
                            </svg>
                        </div>
                        <video autoPlay muted loop src="./video/novovideo.mp4"></video>
                    </div>
                    <div className={style.areaInfo}>
                        <h2>Parceiro 1</h2>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages</p>
                        <a href="">
                            Assisitr agora
                            <div className={style.areaIcon}>
                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M15 6.76795C16.3333 7.53775 16.3333 9.46225 15 10.2321L3.75 16.7272C2.41667 17.497 0.750001 16.5348 0.750001 14.9952L0.750002 2.00481C0.750002 0.465209 2.41667 -0.497042 3.75 0.272758L15 6.76795Z" fill="#2B4CC5"/>
                                </svg>
                            </div>
                        </a>
                    </div>
                </div>

                {/* Video Pareceiro 1 */}
                <div className={style.internalArea}>
                    <div className={style.videoArea}>

                        <div className={style.buttonPlay}>
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15 6.76795C16.3333 7.53775 16.3333 9.46225 15 10.2321L3.75 16.7272C2.41667 17.497 0.750001 16.5348 0.750001 14.9952L0.750002 2.00481C0.750002 0.465209 2.41667 -0.497042 3.75 0.272758L15 6.76795Z" fill="#2B4CC5"/>
                            </svg>
                        </div>
                        <video autoPlay muted loop src="./video/novovideo.mp4"></video>
                    </div>
                    <div className={style.areaInfo}>
                        <h2>Parceiro 1</h2>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages</p>
                        <a href="">
                            Assisitr agora
                            <div className={style.areaIcon}>
                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M15 6.76795C16.3333 7.53775 16.3333 9.46225 15 10.2321L3.75 16.7272C2.41667 17.497 0.750001 16.5348 0.750001 14.9952L0.750002 2.00481C0.750002 0.465209 2.41667 -0.497042 3.75 0.272758L15 6.76795Z" fill="#2B4CC5"/>
                                </svg>
                            </div>
                        </a>
                    </div>
                </div>
            </section>
        </section>
    )
}