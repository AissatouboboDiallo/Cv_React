import { useState } from 'react'
import viteLogo from '/vite.svg'
import Header from './composants/Header'
import SideBar from './composants/SideBar'
import Content from './composants/Content'
import { useSelector, useDispatch } from 'react-redux'
import Footer from './composants/Footer'

function App() {

  const listeVarSide = useSelector(state => state.sideSlice)
  console.log(listeVarSide);

  return (
    <div className='h-screen w-full bg-amber-200 border flex flex-col lg:w-max '>
      
      <Header> </Header>

     <main className='flex-grow sm:flex '>
      <SideBar> </SideBar>
      <Content> </Content>
     </main>
     <Footer> </Footer>
      
    </div>
  )
}

export default App
