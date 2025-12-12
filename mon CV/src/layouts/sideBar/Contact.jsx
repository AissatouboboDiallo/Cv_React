import React from 'react'
import { useSelector } from 'react-redux'

export default function Contact() {
   const listeCompetences = useSelector(state => state.sideSlice)
  return (
    <div className='relative w-full h-max sm:mb-10 mb-10 px-5 '>
      <div className='mb-5'>
        <span className='text-slate-700 font-bold uppercase  text-xl'> Contact </span>
        <div className='bg-slate-700 h-0.5 w-full my-1 '> </div>
      </div>
      <ul className='mt-3'>
        {listeCompetences["contact"].map((contact,index) => {
          if(contact.value ==="github.com/AissatouboboDiallo" ) {
            return <li key={index} className='text-md font-sans my-2 flex gap-5 items-center  text-slate-700 font-semibold ' >
            <img src={contact.url} alt=""  className='w-[15px] h-[15px] ' />
              <a href={`https://${contact.value}`} className='hover:text-slate-900 underline' target='_blank' > {contact.value} </a>           
           </li>
          }
          if(contact.value ==="aissatoubobo094@gmail.com" ) {
            return <li key={index} className='text-md font-sans my-2 flex gap-5 items-center  text-slate-700 font-semibold ' >
            <img src={contact.url} alt=""  className='w-[15px] h-[15px] ' />
              <a href={`mailto:${contact.value}?subject=CV_Linkdlen&body=Bonjour`} className='hover:text-slate-900 underline '> {contact.value} </a>           
           </li>
          }
          else {
            return  <li key={index} className='text-md font-sans my-2 flex gap-5 items-center  text-slate-700 font-semibold ' >
            <img src={contact.url} alt=""  className='w-[15px] h-[15px] ' />
            <span>{contact.value}</span>           
           </li>
          }
          
        })}
      </ul>


    </div>
  )
}
