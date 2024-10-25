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
                            </a>
                        ))}
                    </div>

                ) : (
                    <p>Carregando posts do Instagram...</p>
                )}
            </div>
        </section>
    )
}