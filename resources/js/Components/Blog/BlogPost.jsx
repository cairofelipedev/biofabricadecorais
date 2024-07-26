import React from 'react';
import './BlogPost.scss';

const BlogPost = ({ image, text1, text2, text3, link }) => {
  return (
    <div className="blog-post">
      <img src={image} alt="Post" className="post-image" />
      <div className="post-content">
        <p className='tittle1'>{text1}</p>
        <p className='tittle2'>{text2}</p>
        <p className='tittle3'>{text3}</p>
        <a href={link} className="post-button">Conferir Matéria</a>
      </div>
    </div>
  );
};

export default BlogPost;
