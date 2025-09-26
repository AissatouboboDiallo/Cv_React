import React from 'react'
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addSide } from '../features/sidebar'
import Competences from '../layouts/sideBar/Competences'
import Langages from '../layouts/sideBar/Langages'
import Contact from '../layouts/sideBar/Contact'

export default function SideBar() {
    const [count, setCount] = useState(0)
    const dispatch =useDispatch()
      
    const listeVarSides = useSelector(state => state.sideSlice)
    console.log(listeVarSides["competences"]);

   

  return (
    <div className='w-4/ bg-stone-200  lg:pt-15 pr-5 ' >
        <div className=' flex flex-col justify-center items-center gap-2 h-max pt-7  w-full '>
            <Competences listeCompetences={listeVarSides["competences"]} > </Competences>
            <Langages listeLangages={listeVarSides["langages"]} >    </Langages>
            <Contact listeContact={listeVarSides["contact"]} >    </Contact>

        </div>      
      
    </div>
  )
}
