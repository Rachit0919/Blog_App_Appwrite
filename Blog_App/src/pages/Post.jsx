// import React, { useEffect, useState } from "react";
// import { Link, useNavigate, useParams } from "react-router-dom";
// import appwriteService from "../appwrite/config";
// import { Button, Container } from "../components";
// import parse from "html-react-parser";
// import { useSelector } from "react-redux";
// import placeholderImage from "../assets/blog-placeholder.svg";

// export default function Post() {
//     const [post, setPost] = useState(null);
//     const { slug } = useParams();
//     const navigate = useNavigate();

//     const userData = useSelector((state) => state.auth.userData);

//     const isAuthor = post && userData ? post.userId === userData.$id : false;

//     useEffect(() => {
//         if (slug) {
//             appwriteService.getPost(slug).then((post) => {
//                 if (post) setPost(post);
//                 else navigate("/");
//             });
//         } else navigate("/");
//     }, [slug, navigate]);

//     const deletePost = () => {
//         appwriteService.deletePost(post.$id).then((status) => {
//             if (status) {
//                 appwriteService.deleteFile(post.featuredImage);
//                 navigate("/");
//             }
//         });
//     };

//     return post ? (
//         <div className="py-8 w-full">
//             <Container>
//                 <div className="w-full flex justify-center mb-6 relative border border-indigo-200 rounded-xl p-3 shadow-lg">
//                     <img
//                         src={post.featuredImage ? appwriteService.getFilePreview(post.featuredImage) : placeholderImage}
//                         alt={post.title}
//                         className="rounded-xl w-full h-72 md:h-96 object-cover"
//                         onError={(e) => {
//                             e.target.onerror = null;
//                             e.target.src = placeholderImage;
//                         }}
//                     />

//                     {isAuthor && (
//                         <div className="absolute right-6 top-6">
//                             <Link to={`/edit-post/${post.$id}`}>
//                                 <Button bgColor="bg-indigo-600" className="mr-3 shadow-md hover:bg-indigo-700 transition-colors">
//                                     Edit
//                                 </Button>
//                             </Link>
//                             <Button bgColor="bg-red-500" className="shadow-md hover:bg-red-600 transition-colors" onClick={deletePost}>
//                                 Delete
//                             </Button>
//                         </div>
//                     )}
//                 </div>
//                 <div className="w-full mb-8">
//                     <h1 className="text-3xl md:text-4xl font-bold text-indigo-800">{post.title}</h1>
//                 </div>
//                 <div className="browser-css bg-white p-6 rounded-xl shadow-md border border-indigo-100 w-full">
//                     {parse(post.content)}
//                 </div>
//             </Container>
//         </div>
//     ) : null;
// }

import React, { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import appwriteService from "../appwrite/config"
import { Button, Container } from "../components"
import parse from "html-react-parser"
import { useSelector } from "react-redux"
import placeholderImage from "../assets/blog-placeholder.svg"

export default function Post() {
  const [post, setPost] = useState(null)
  const { slug } = useParams()
  const navigate = useNavigate()

  const userData = useSelector((state) => state.auth.userData)
  const isAuthor = post && userData ? post.userId === userData.$id : false

  useEffect(() => {
    if (slug) {
      appwriteService.getPost(slug).then((post) => {
        if (post) setPost(post)
        else navigate("/")
      })
    } else {
      navigate("/")
    }
  }, [slug, navigate])

  const deletePost = () => {
    appwriteService.deletePost(post.$id).then((status) => {
      if (status) {
        appwriteService.deleteFile(post.featuredImage)
        navigate("/")
      }
    })
  }

  return post ? (
    <section className="py-10">
      <Container>
        {/* Featured Image */}
        <div className="relative mb-8">
          <img
            src={
              post.featuredImage
                ? appwriteService.getFilePreview(post.featuredImage)
                : placeholderImage
            }
            alt={post.title}
            className="w-full h-72 md:h-96 object-cover rounded-2xl shadow-md border border-indigo-100"
            onError={(e) => {
              e.target.onerror = null
              e.target.src = placeholderImage
            }}
          />

          {isAuthor && (
            <div className="absolute top-4 right-4 flex space-x-3">
              <Link to={`/edit-post/${post.$id}`}>
                <Button
                  bgColor="bg-indigo-600"
                  className="shadow-md hover:bg-indigo-700"
                >
                  Edit
                </Button>
              </Link>
              <Button
                bgColor="bg-red-500"
                className="shadow-md hover:bg-red-600"
                onClick={deletePost}
              >
                Delete
              </Button>
            </div>
          )}
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-6">
          {post.title}
        </h1>

        {/* Content */}
        <div className="prose prose-indigo max-w-none bg-white p-6 md:p-8 rounded-2xl shadow-md border border-indigo-100">
          {parse(post.content)}
        </div>
      </Container>
    </section>
  ) : null
}
