import React from 'react'
import telephone from '/icons/telephone.png'
import DetailsEdu from './DetailsEdu'
import ParcoursEdu from './ParcoursEdu'
import LaureatEdu from './LaureatEdu'
import FormationEdu from './FormationEdu'

import { useState, useEffect, useRef } from 'react'

export default function Education({contentEdu}) {
  const [show,setshow] = useState(0)
  const btnRef = useRef(null);

  useEffect(() => {
    if (btnRef.current) {
      btnRef.current.focus();
    }
  }, []);
  const tabList = [
          {name:'Parcours' , conponent: < ParcoursEdu /> },
          {name:'Laureat/prix' , conponent: < LaureatEdu /> },
          {name:'Formation' , conponent: < FormationEdu /> },
  
      ]
  return (
    <div className='flex flex-col relative h-max lg:w-[1150px] sm:w-full  gap-2'>
          <div className="flex items-center gap-5 ">
            <div className='w-[30px]  h-[30px] rounded-full bg-slate-700 mt-1 text-center pt-1  '>
                <i className="fa-solid fa-graduation-cap text-slate-100" ></i>      
           </div>
            <div className="flex flex-col w-full">
                <span className='text-slate-700 font-bold uppercase  text-xl'> {contentEdu.name} </span>
                <div className='bg-slate-700 h-0.5 w-full my-1 '> </div>
            </div>
    
          </div>
          <div className="flex-col">
             <div className='relative w-full h-max'>
                  <div className='flex gap-5 items-center justify-center sm:border border-none   ml-3  rounded  mb-5'>
                    {tabList.map((tab, index) => (
                        <button className={show ==0 && index==0 ?'z-0 rounded w-max text-lg font-semibold text-slate-700 outline-none  hover:ring-3 cursor-pointer bg-slate-100 text-slate-700 ring-3  px-2 py-1':"z-0 rounded w-max text-lg font-semibold hover:bg-gray-50 hover:text-slate-700 hover:outline-none  hover:ring-3 cursor-pointer focus:bg-gray-50 focus:text-slate-700 focus:outiline-none focus:ring-3    text-white bg-slate-700  px-2 py-1" } 
                        key={index} ref={index ===0? btnRef: null } 
                        onClick={() => setshow(index)}
                        > 
                        {tab.name}
                        </button>
                    ))}
                  </div>
              
                </div>
               <div className="flex">
                  <div className='border bg-red-100  m-2'>
          
                  </div>
                  <div className='w-full relative  h-max text-md ml-7 font-sans text-slate-700 font-semibold'> 
                     { tabList[show].conponent}
                  </div>
              </div>
          </div>
          
    </div>
  )
}
