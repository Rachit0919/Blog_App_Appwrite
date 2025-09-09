import React from "react";
import appwriteService from "../appwrite/config";
import {Link, useNavigate } from "react-router-dom";

function Postcard({ $id, title, featuredImage }) {
  const imageUrl = appwriteService.getFileView(featuredImage);
  // console.log("Image URL:", imageUrl);
  const navigate = useNavigate();

  

  const handleClick = () => {
    navigate(`/post/${$id}`);
  };

  

  return (
    // <Link to={`/post/${$id}`}className="no-underline">
      <div className="w-full flex flex-col justify-center bg-gray-100 rounded-xl p-4
       bg-gradient-to-r from-[#4285F4] to-[#7B42F6] cursor-pointer"
       onClick={handleClick}
       >
        <div className="w-full flex justify-center mb-4">
          {/* <img
                        src={imageUrl}
                        alt={title}
                        className='rounded-xl'
                        onError={(e) => {
                            e.target.src = "/images/fallback.png"; // Optional fallback
                        }} */}
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-48 object-cover rounded-xl"
            onError={(e) => {
              e.target.src = "/images/fallback.png";
            }}
          />
          
        </div>
        <h2 className=" flex justify-center text-xl text-center font-bold
        //  text-gradient-to-r from-[#4285F4] to-[#7B42F6]
        text-white 
          py-6 bottom-0 bg-clip-text no-underline"
          style={{ textDecoration: "none" }}  >
          {title}
        </h2>
      </div>
    //  </Link>
  );
}

export default Postcard;
