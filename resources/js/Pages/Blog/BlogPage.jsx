// src/BlogPage.js
import React from 'react';
import BlogPost from "@/Components/Blog/BlogPost";
import './BlogPage.scss';
import Footer from "@/Components/Home/Footer/Footer";
import Hero from "@/Components/Home/Hero/Hero";

const BlogPage = () => {
  const posts = [
    {
      image: 'https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/3.jpg.webp',
      text1: 'GoPro: Os Corais de Porto de Galinhas + Dicas de GoPro',
      text2: 'GoPro',
      text3: '18/01/2022 3',
      link: 'https://www.youtube.com/watch?v=8KRPsUBGBe0'
    },
    {
      image: 'https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/3.jpg.webp',
      text1: 'GoPro: Os Corais de Porto de Galinhas + Dicas de GoPro',
      text2: 'GoPro',
      text3: '18/01/2022',
      link: 'https://www.youtube.com/watch?v=8KRPsUBGBe0'
    },
    {
      image: 'https://biofabricadecorais.com/wp-content/webp-express/webp-images/uploads/2022/04/3.jpg.webp',
      text1: 'GoPro: Os Corais de Porto de Galinhas + Dicas de GoPro',
      text2: 'GoPro',
      text3: '18/01/2022',
      link: 'https://www.youtube.com/watch?v=8KRPsUBGBe0'
    }
  ];

  return (
    <>
        <Hero />
    <div className="blog-page">
      {posts.map((post, index) => (
        <BlogPost
          key={index}
          image={post.image}
          text1={post.text1}
          text2={post.text2}
          text3={post.text3}
          link={post.link}
        />
      ))}
    </div>
     <Footer />
     </>
  );
};

export default BlogPage;
