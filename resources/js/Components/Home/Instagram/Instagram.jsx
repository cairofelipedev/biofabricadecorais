import style from './Instagram.module.scss'
import axios from 'axios';
import React, { useEffect, useState } from 'react';

export default function Instagram() {

    const [posts, setPosts] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const token = "IGQWRNVEtjQTdaeG1TVzBYN2hkb2pWNldsYzZA4TWlSQVlvaXE1WnpPTUVVeFdNR28wajhpQ2V3d2xxdjhSOUJDaHN2cFZAkeEZAxODJobHBCcFVQb2s3N25tZAkctTS1mdXhhZAUxTdWM2dWc3Y3BFa1lOQnRNNFZADMWMZD";
        const fields = "media_type,media_url,thumbnail_url,permalink";
        const limit = 12;
        const url = `https://graph.instagram.com/me/media?fields=${fields}&access_token=${token}&limit=${limit}`;

        const fetchInstagramData = async () => {
            try {
                const response = await axios.get(url);
                setPosts(response.data.data);
            } catch (error) {
                setError("Erro ao buscar dados do Instagram.");
            }
        };

        fetchInstagramData();
    }, []);

    return (
        <section className={`${style.container} instagram-feed-container`}>

            {/* List */}
            <div className={style.capsula}>
                {posts.length > 0 ? (
                    <div className={style.list}>
                        {posts.map((post, index) => (
                            <a key={index} href={post.permalink} className={style.item}>
                                {post.media_type === "VIDEO" ? (
                                    <img
                                        src={post.thumbnail_url}
                                        alt="Thumbnail do vídeo"
                                        style={{ width: "100%", height: "400px" }}
                                        className="object-cover"
                                    />
                                ) : (
                                    <img
                                        src={post.media_url}
                                        alt="Imagem do post"
                                        style={{ width: "100%", height: "400px" }}
                                        className="object-cover"
                                    />
                                )}
                                <div className={style.link}>
                                    Ver Publicação
                                    <div className={style.buttonArea}>
                                        <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M10.7692 7.07384C11.0761 6.75646 11.0761 6.24103 10.7692 5.92365L6.84062 1.86115C6.53371 1.54376 6.03527 1.54376 5.72835 1.86115C5.42143 2.17853 5.42143 2.69396 5.72835 3.01134L8.31875 5.68751H0.785714C0.351116 5.68751 0 6.0506 0 6.50001C0 6.94943 0.351116 7.31251 0.785714 7.31251H8.31629L5.7308 9.98868C5.42388 10.3061 5.42388 10.8215 5.7308 11.1389C6.03772 11.4563 6.53616 11.4563 6.84308 11.1389L10.7717 7.07638L10.7692 7.07384Z" fill="black" />
                                        </svg>
                                    </div>
                                </div>
                                <div className={style.icon}>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" /></svg>
                                </div>
                            </a>
                        ))}
                    </div>

                ) : (
                    <>
                  {/* <p>Carregando posts do Instagram...</p> */}
                    </>
                )}
            </div>
        </section>
    )
}