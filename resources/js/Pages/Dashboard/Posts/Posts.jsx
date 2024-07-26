import React, { useEffect, useState } from 'react';
import axios from 'axios';

const PostsList = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await axios.get('/api/posts');
                setPosts(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Erro ao buscar Posts:', error);
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    const downloadImage = async (url) => {
        const downloadUrl = `/download-image?url=${encodeURIComponent(url)}`;
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = url.split('/').pop();
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    if (loading) {
        return <div>Carregando...</div>;
    }

    return (
        <div className="grid grid-cols-1 xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-2 gap-6">
            {posts.map((post) => (
                <div key={post.id} className="bg-white shadow-sm rounded-lg p-4">
                    <img src={post.media} alt={post.name} className="w-full object-cover rounded-md mb-4" />
                    <div className="flex justify-between">
                        <h2 className="text-lg font-semibold mb-2">{post.title}</h2>
                        <button
                            className="font-semibold p-2 bg-[#b6d049] rounded-full text-[13px] box-border px-[20px]"
                            onClick={() => downloadImage(post.media)}
                        >
                            Baixar
                        </button>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                        <p className='text-[#656565] text-[13px] font-semibold'>Criado em {new Date(post.created_at).toLocaleDateString()}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default PostsList;
