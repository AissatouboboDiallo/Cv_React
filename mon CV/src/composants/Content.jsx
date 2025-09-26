import React from 'react'
import { useSelector } from 'react-redux'
import Profils from '../layouts/content/Profils';
import ExperiencesPro from '../layouts/content/ExperiencesPro';
import Education from '../layouts/content/Education';

export default function Content() {
  const listeContent = useSelector(state => state.contentSlice)
  console.log(listeContent);
  const content = listeContent.map((content, index) => {
    if (content.name === 'Profil') {
      return <Profils contentProfil = {content} key={index} >  </Profils>
    }
    if (content.name === 'Experiences') {
      return <ExperiencesPro contentExp = {content} key={index}>  </ExperiencesPro>
    }
    if (content.name === 'Education') {
      return <Education contentEdu = {content} key={index}>  </Education>
    }
  }) 
  
  return (
    <div className=' flex-grow  bg-gray-100 flex flex-col gap-2 p-5  '>
      
      {content}
    </div>
  )
}
