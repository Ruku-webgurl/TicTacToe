import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import Game from './pages/Game'
import History from './pages/History'
import LeadBoard from './components/LeadBoard'


const App = () => {
  return (

   <BrowserRouter>
   
   <Routes>
    
    <Route path='/register'element={<Register/>}/>
    <Route path='/'element={<Login/>}/>
    <Route path='/game'element={<Game/>}/>
    <Route path='/history'element={<History/>}/>
    <Route path='/leadboard'element={<LeadBoard/>}/>

   </Routes>
   </BrowserRouter>
  )
}

export default App