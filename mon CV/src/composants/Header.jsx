import React from 'react'
import image from '../assets/moi8_png.png'

export default function Header() {
  return (
    <div className='w-full sm:h-max lg:h-1/5 bg-slate-800 flex sm:gap-3 justify-between  '>
        <div className='w-1/4 center z-0 ml-5 sm:ml-0 mb-5 sm:mb-0 '>
           <div className="  rounded-full border-4 border-white overflow-hidden lg:mt-3 lg:w-50  lg:h-50  sm:w-35  sm:h-35  mt-10 lg:ml-18 mx-auto ">
             <img src={image} alt="Profil" className="object-cover object-top w-full h-full rounded-full " />
           </div>
        </div>
        
        <div className='flex-grow mt-10  '>
         <div className='flex mx-auto sm:pt-0 pt-7  sm:ml-0 ml-5 flex-col justify-center  sm:items-center  items-start gap-2'>
            <span className='text-sm  sm:pl-0 pl-8 sm:text-3xl font-bold text-white uppercase'> Aissatou bobo diallo </span>
            <span className='text-sm sm:tracking-widest sm:pl-0 pl-8 text-gray-300 font-semibold'> DEVELOPPEUSE FULLSTACK </span>
         </div>
        </div>      
    </div>
  )
}
