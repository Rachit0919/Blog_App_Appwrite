import React from 'react'
import { Link } from 'react-router-dom'
import blogLogo from '../assets/blog-logo.svg'

function Logo({width = '100px'}) {
  return (
    <Link to="/">
      <img 
        src={blogLogo} 
        alt="MegaProject Blog" 
        className="rounded bg-white p-1 shadow-md" 
        width={width} 
      />
    </Link>
  )
}

export default Logo