import React from 'react'
import { Link } from "react-router-dom";
import Resume from "../assets/Resume.pdf";

function Header() {  
    function handleResume() {
  window.open(Resume, "_blank");
}

  return (
    <div>
        <div className="flex items-center justify-between bg-lime-300 text-emerald-900">
        
    
        <h1 className="text-3xl font-bold text-blue-900 p-5">PORTFOLIO</h1>

    
        <nav className="flex space-x-6 whitespace-nowrap">
          <Link to="/home" className="m-4 transition transform hover:scale-120 hover:text-blue-900 hover:underline m-4 p-1 ">Home</Link>
          <Link to="/experience" className="m-4 transition transform hover:scale-120 hover:text-blue-900 hover:underline m-4 p-1 ">Education</Link>
          <Link to="/about" className="m-4 transition transform hover:scale-120 hover:text-blue-900 hover:underline m-4 p-1 ">About Me</Link>
          <Link to="/contact" className="m-4 transition transform hover:scale-120 hover:text-blue-900 hover:underline m-4 p-1 ">Contact Me</Link>
          <button onClick={handleResume} className='m-4 p-1 hover:text-blue-900 bg-white text-emerald-900 px-5 py-2 rounded-lg outline outline-blue-900 outline-2 '>Get My Resume</button>
        </nav>
        </div>  
    </div>
  )
}
export default Header
