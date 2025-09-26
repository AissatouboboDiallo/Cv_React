import React from 'react'
import { useState,useEffect } from 'react'
import chevron from '/chevron.svg'

export default function DetailsEdu({education, panelNumber}) {
  const [showPanel, setShowPanel] = useState(false)
      useEffect(() => {if(panelNumber ===1) setShowPanel(true) } , [])
    return (
      <div className='py-4 border rounded mb-2 hover:bg-stone-200  hover:border-none hover:cursor-pointer '>
          <div className='flex justify-between cursor-pointer px-4 ' onClick={() => setShowPanel(!showPanel)}>
              <span className='font-bold text-lg'> {education.niveau} </span>
              <img src={chevron} alt="" onClick={() => setShowPanel(!showPanel)} className=' cursor-pointer w-[25px]'
              style={{transform : `${ showPanel ? 'rotate(90deg)':'rotate(0deg)'}`}} />
          </div>
       {showPanel && <div className='bg-stone-200 cursor-auto px-4 py-2 rounded-l-xl'>
          <div className="flex justify-between pl-5 my-2">
             <span className='font-bold'> {education.institution} </span> 
             <span className='font-bold' > {education.date}</span>
          </div>
          <span className='ml-5'>
            Mention : {education.mention}
          </span>
       </div> }
      </div>
    )
}
