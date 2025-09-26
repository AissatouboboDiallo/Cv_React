import React from 'react'
import { useSelector } from 'react-redux';

export default function BackEnd() {
    const listeCompetences = useSelector(state => state.sideSlice)
  return (
    <ul className='flex flex-col sm:px-0 mx-7 sm:mx-5 items-start py-1 ' >
       {listeCompetences["competences"].map((competence, index) => {
        if (competence.type === 'BackEnd' && competence.favoris >= 1 && competence.favoris <= 5) {
          // Construire les points pleins et vides selon favoris
          const fullPoints = competence.favoris;
          const emptyPoints = 5 - fullPoints;

          return (
            <li key={index} className='flex items-baseline justify-between w-full my-1 text-slate-700 font-semibold text-md '>
              <span className=' font-sans leading-6'>{competence.name}</span>
              <div className='flex gap-2'>
                {Array(fullPoints).fill(0).map((_, i) => (
                  <div key={"full-" + i} className='bg-slate-700 h-2.5 w-2 rounded-full'></div>
                ))}
                {Array(emptyPoints).fill(0).map((_, i) => (
                  <div key={"empty-" + i} className='bg-slate-400 h-2.5 w-2 rounded-full'></div>
                ))}
              </div>
            </li>
          )
        }
        return null
      })}
    </ul>
  )
}
