import React from 'react'
import{Routes,Route} from 'react-router-dom'
import { Navbar } from './Component/Navbar'
import { Home } from './Component/Home'
import { About } from './Component/About'
import { Services } from './Component/Services'
const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/About' element={<About/>}/>
      <Route path='/Services' element={<Services/>}/>
    </Routes>

    </>
  )
}

export default App