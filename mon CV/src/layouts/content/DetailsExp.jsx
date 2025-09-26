import React from 'react'
import { useState,useEffect } from 'react'
import chevron from '/chevron.svg'

export default function DetailsExp({experience, panelNumber}) {
    const [showPanel, setShowPanel] = useState(false)
    useEffect(() => {if(panelNumber ===1) setShowPanel(true) } , [])
  return (
    <div className='px-0 py-4 border rounded mb-2 hover:bg-stone-200  hover:border-none hover:cursor-pointer' >
        <div className='flex justify-between cursor-pointer px-4' onClick={() => setShowPanel(!showPanel)}>
            <span className='font-bold text-lg'> {experience.nameEntreprise} </span>
            <img src={chevron} alt="" onClick={() => setShowPanel(!showPanel)} className=' cursor-pointer w-[25px]'
            style={{transform : `${ showPanel ? 'rotate(90deg)':'rotate(0deg)'}`}} />
        </div>
     {showPanel && <div className='bg-stone-200 cursor-auto px-4 pb-4 rounded-l-2xl'>
        <div className="flex justify-between pl-5 my-2">
           <span className='font-bold'> {experience.statut} </span> 
           <span className='font-bold' > {experience.date}</span>
        </div>
        <ul className='ml-5 list-disc'>
            {experience.experienceAcquises.map((exp,index) => (
                <li key={index}  > 

                {exp} 
                </li>
            ))}
        </ul>
     </div> }
    </div>
  )
}
