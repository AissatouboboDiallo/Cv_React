import React from 'react'
import FrontEnd from './FrontEnd' 
import Outils from './Outils'
import BackEnd from './BackEnd' 
import { useState, useEffect, useRef } from 'react'

export default function Competences() {    
    const [show,setShow] = useState(0)
     const btnFocusRef = useRef(null);
    
      useEffect(() => {
        if (btnFocusRef.current) {
          btnFocusRef.current.focus();
        }
      }, []);

    const tabList = [
        {name:'Front-end' , conponent: < FrontEnd /> },
        {name:'Back-end' , conponent: < BackEnd /> },
        {name:'Outils' , conponent: < Outils /> },

    ]
  return (
    <div className='relative w-full h-max'>
       <div className='flex gap-5 items-center justify-center sm:border border-none   ml-3  rounded  mb-5'>
        {tabList.map((tab, index) => (
            <button className={show ==0 && index==0 ?'z-0 rounded w-max text-lg font-semibold text-slate-700 outline-none  hover:ring-3 cursor-pointer bg-slate-100 text-slate-700 ring-3  px-2 py-1':"z-0 rounded w-max text-lg font-semibold hover:bg-gray-50 hover:text-slate-700 hover:outline-none  hover:ring-3 cursor-pointer focus:bg-gray-50 focus:text-slate-700 focus:outiline-none focus:ring-3    text-white bg-slate-700  px-2 py-1" } 
            key={index} ref={index ===0? btnFocusRef: null } 
            onClick={() => setShow(index)}
            > 
            {tab.name}
            </button>
        ))}
       </div>
       <div>
        { tabList[show].conponent}
       </div>

    </div>
  )
}
