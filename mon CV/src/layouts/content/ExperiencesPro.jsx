import React from 'react'
import telephone from '/icons/telephone.png'
import DetailsExp from './detailsExp'

export default function ExperiencesPro({contentExp}) {
  return (
    <div className='flex flex-col relative h-max lg:w-[1150px] sm:w-full my-5 gap-2'>
          <div className="flex items-center gap-5 ">
            <div className='w-[30px]  h-[30px]  rounded-full bg-slate-700 pt-1 text-center '>
                <i className="fa-solid fa-briefcase text-slate-100 "></i>
            </div>
            <div className="flex flex-col w-full">
                <span className='text-slate-700 font-bold uppercase  text-xl'> {contentExp.name} Professionnelles </span>
                <div className='bg-slate-700 h-0.5 w-full my-1 '> </div>
            </div>
    
          </div>
          <div className="flex">
            <div className='border bg-red-100  m-2'>
    
            </div>
            <div className='w-full relative h-max ml-7 text-md font-sans text-slate-700 font-semibold'>
              {contentExp.content.map((exp,index) => (
                <DetailsExp panelNumber={index+1} key={index} experience = {exp} > </DetailsExp >
              ))} 
            </div>
          </div>
        </div>
  )
}
