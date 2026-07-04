import React from 'react'
import { Link, useNavigate } from 'react-router-dom'


function Navbar() {
  const navigate=useNavigate();
  return (

      <nav className="fixed top-0 left-0 w-full h-20 bg-[#ffb74d] px-8 z-50">
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-3xl font-bold text-blue-500">
          Budget Tracker
        </h1>
        {/* Navigation Links */}
        <div className="flex items-center gap-8 text-gray-700 font-medium">
          <h4 className="cursor-pointer hover:text-black">
            <a href="#home" className='hover:text-black'>Home</a>
             
          </h4>
          <h4 className="cursor-pointer hover:text-black">
            <a href="#features" className="hover:text-black">
            Features
          </a>
            
          </h4>
          <h4 className="cursor-pointer hover:text-black">
            <a href="#facilities" className='hover:text-black'>Facilities</a>
          </h4>
          <h4 className="cursor-pointer hover:text-black">
            <a href="#footersec" className='hover:text-black'>Footer</a>
            
          </h4>
        </div>
        {/* Button */}
        <button className="bg-gray-700 text-white px-6 py-2 rounded-xl 
        font-semibold hover:bg-gray-800 transition"
        onClick={()=>{navigate("/Login ")}}>
           Sign In
        </button>

      </div>
    </nav>
  )
}

export default Navbar