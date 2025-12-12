import React from 'react'
import { useSelector } from 'react-redux'
import { useState,useEffect } from 'react'
import chevron from '/chevron.svg'

export default function LaureatEdu() {
 const listeParcours = useSelector(state => state.contentSlice)
    const [showPanelLaureat,setshowPanelLaureat] = useState(true)

        
    console.log(listeParcours);
        
  return (
    <>
      {listeParcours[2].content.map((education, index) => {
        if(education.type==="Laureat_prix") {
            return <div key={index} className='py-4 border rounded mb-2 hover:bg-stone-200  hover:border-none hover:cursor-pointer '>
                      <div className='flex justify-between cursor-pointer px-4 ' onClick={() => setshowPanelLaureat(!showPanelLaureat)}>
                          <span className='font-bold text-lg'> {education.niveau} </span>
                          <img src={chevron} alt="" onClick={() => setshowPanelLaureat(!showPanelLaureat)} className=' cursor-pointer w-[25px]'
                          style={{transform : `${ showPanelLaureat ? 'rotate(90deg)':'rotate(0deg)'}`}} />
                      </div>
                   {showPanelLaureat && <div className='bg-stone-200 cursor-auto px-4 py-2 rounded-l-xl'>
                      <div className="flex justify-between pl-5 my-2">
                         <span className='font-bold'> {education.institution} </span> 
                         <span className='font-bold' > {education.date}</span>
                      </div>
                      <div className='flex-col'>
                            <span className='ml-5'>
                        Merite : {education.recompense}
                      </span>
                      
                      </div>
                      
                   </div> }
                  
                </div>
        }
      })}
    </>
  )
}
