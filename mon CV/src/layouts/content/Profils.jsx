import React from 'react'

export default function Profils({contentProfil}) {
  return (
    <div className='flex flex-col relative h-max lg:w-[1150px] sm:w-full  gap-2'>
      <div className="flex items-center gap-5 ">
        <div className='w-[30px]  h-[30px] rounded-full bg-slate-700  pt-1 text-center '>
            <i className="fa-solid fa-user text-slate-100 "></i>
        </div>
        <div className="flex flex-col w-full">
            <span className='text-slate-700 font-bold uppercase  text-xl'> {contentProfil.name} </span>
            <div className='bg-slate-700 h-0.5 w-full my-1 '> </div>
        </div>

      </div>
      <div className="flex">
        <div className='border bg-red-100  m-2'>

        </div>
        <div className='w-full relative  h-max ml-7 text-md font-sans text-slate-700 font-semibold'> 
            {contentProfil.content}
        </div>
      </div>
    </div>
  )
}
