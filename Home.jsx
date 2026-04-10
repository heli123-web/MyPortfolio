import React from 'react'
import Image from "../assets/my.jpeg"

function Home() {
  return (
    <div>
    <div className=' flex justify-center'>
        <div>
            <img src= {Image} className='w-[300px] h-[300px] m-3 p-3 border 
            border-4 border-lime-400 rounded-3xl shadow-xl object-cover rounded-full 
            transition-transform duration-500 hover:scale-90'/>
            
        </div>
        <div className="flex flex-col justify-center">
            <h1 className='text-8xl text-blue-900 hover:scale-80 
            transition duration-200'>HELI DABHI</h1>
            <p className="mt-3 text-5xl tracking-widest text-gray-600 
            hover:scale-80 transition duration-300">
      Web Developer
    </p>
            
        </div>
            
        
       </div>
       
    </div>
  )
}

export default Home