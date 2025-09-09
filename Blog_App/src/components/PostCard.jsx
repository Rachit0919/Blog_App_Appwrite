// import React from 'react'
// import appwriteService from "../appwrite/config"
// import {Link} from 'react-router-dom'
// import defaultImage from '../assets/blog-placeholder.svg'

// function PostCard({$id, title, featuredImage}) {
//     const imageUrl = featuredImage ? appwriteService.getFilePreview(featuredImage) : defaultImage;
    
//   return (
//     <Link to={`/post/${$id}`}>
//         <div className='w-full bg-white shadow-md hover:shadow-lg transition-shadow duration-300 rounded-xl p-4 border border-indigo-100'>
//             <div className='w-full justify-center mb-4'>
//                 <img 
//                   src={imageUrl} 
//                   alt={title}
//                   className='rounded-xl w-full h-40 object-cover' 
//                   onError={(e) => {
//                     e.target.onerror = null;
//                     e.target.src = defaultImage;
//                   }}
//                 />
//             </div>
//             <h2
//             className='text-xl font-bold text-indigo-800'
//             >{title}</h2>
//         </div>
//     </Link>
//   )
// }


// export default PostCard


import React from "react";
import appwriteService from "../appwrite/config";
import { Link } from "react-router-dom";
import defaultImage from "../assets/blog-placeholder.svg";

function PostCard({ $id, title, featuredImage }) {
  const imageUrl = featuredImage
    ? appwriteService.getFilePreview(featuredImage)
    : defaultImage;

  return (
    <Link to={`/post/${$id}`} className="block group">
      <div className="w-full bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
        {/* Post Image */}
        <div className="w-full aspect-[16/10] bg-gray-100">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = defaultImage;
            }}
          />
        </div>

        {/* Post Content */}
        <div className="p-4">
          <h2 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors duration-200 line-clamp-2">
            {title}
          </h2>
        </div>
      </div>
    </Link>
  );
}

export default PostCard;



