import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { FaCircle, FaRegCircle } from 'react-icons/fa'; // Ícones para os dots
import axios from 'axios';
import style from './Instagram.module.scss'

const InstagramFeed = () => {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = "IGQWRNVEtjQTdaeG1TVzBYN2hkb2pWNldsYzZA4TWlSQVlvaXE1WnpPTUVVeFdNR28wajhpQ2V3d2xxdjhSOUJDaHN2cFZAkeEZAxODJobHBCcFVQb2s3N25tZAkctTS1mdXhhZAUxTdWM2dWc3Y3BFa1lOQnRNNFZADMWMZD";
    const fields = "media_type,media_url,thumbnail_url,permalink";
    const limit = 5;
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

  const CustomPrevArrow = ({ onClick }) => (
    <div onClick={onClick} style={{ ...arrowStyle, left: "10px" }}>
      <IoIosArrowBack color="white" size={16} />
    </div>
  );

  const CustomNextArrow = ({ onClick }) => (
    <div onClick={onClick} style={{ ...arrowStyle, right: "10px" }}>
      <IoIosArrowForward color="white" size={16} />
    </div>
  );

  const arrowStyle = {
    background: "#1e3a8a",
    borderRadius: "50%",
    width: "50px",
    height: "50px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer",
    zIndex: 1,
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4, // Mantém 4 slides visíveis
    slidesToScroll: 1,
    autoplay: true, // Habilita autoplay
    autoplaySpeed: 3000, // Velocidade do autoplay (3 segundos)
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
    appendDots: (dots) => (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '10px' }}>
        {dots.map((dot, index) => (
          <div key={index} style={{ margin: '0 5px', cursor: 'pointer' }}>
            {dot.props.className.includes('slick-active') ? (
              <FaCircle color="#1e3a8a" size={12} /> // Dot ativo
            ) : (
              <FaRegCircle color="#ccc" size={12} /> // Dot inativo
            )}
          </div>
        ))}
      </div>
    ),
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className={`${style.container} instagram-feed-container mx-auto max-w-7xl`}>
      <h2 className="">Últimas Postagens do Instagram</h2>
      {posts.length > 0 ? (
        <Slider {...settings}>
          {posts.map((post, index) => (
            <div key={index} className="instagram-post px-2">
              <a href={post.permalink} target="_blank" rel="noopener noreferrer">
                {post.media_type === "VIDEO" ? (
                  <img
                    src={post.thumbnail_url}
                    alt="Thumbnail do vídeo"
                    style={{ width: "100%", height: "400px" }}
                    className="object-cover rounded-xl"
                  />
                ) : (
                  <img
                    src={post.media_url}
                    alt="Imagem do post"
                    style={{ width: "100%", height: "400px" }}
                    className="object-cover rounded-xl"
                  />
                )}
              </a>
            </div>
          ))}
        </Slider>
      ) : (
        <p>Carregando posts do Instagram...</p>
      )}
    </div>
  );
};

export default InstagramFeed;
