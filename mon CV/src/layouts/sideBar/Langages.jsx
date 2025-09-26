import React from 'react'
import { useSelector } from 'react-redux'

export default function Langages() {
   const listeCompetences = useSelector(state => state.sideSlice)
  return (
    <div className='relative w-full h-max my-3  px-5 '>
      <div>
        <span className='text-slate-700 font-bold uppercase  text-xl '> Langues </span>
        <div className='bg-slate-700 h-0.5 w-full my-1 '> </div>
      </div>
      <ul className='mt-3'>
        {listeCompetences["langages"].map((langue,index) => (
          <li key={index} className='text-md font-sans my-2 text-slate-700 font-semibold ' >{langue.name} ({langue.niveau}) </li>
        ))}
      </ul>


    </div>
  )
}
