import React from 'react'
import appwriteService from "../appwrite/config"
import {Link} from 'react-router-dom'
import defaultImage from '../assets/blog-placeholder.svg'

function PostCard({$id, title, featuredImage}) {
    const imageUrl = featuredImage ? appwriteService.getFilePreview(featuredImage) : defaultImage;
    
  return (
    <Link to={`/post/${$id}`}>
        <div className='w-full bg-white shadow-md hover:shadow-lg transition-shadow duration-300 rounded-xl p-4 border border-indigo-100'>
            <div className='w-full justify-center mb-4'>
                <img 
                  src={imageUrl} 
                  alt={title}
                  className='rounded-xl w-full h-40 object-cover' 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = defaultImage;
                  }}
                />
            </div>
            <h2
            className='text-xl font-bold text-indigo-800'
            >{title}</h2>
        </div>
    </Link>
  )
}


export default PostCard