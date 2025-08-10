import React from 'react'
import Sign from './components/Sign'
import { Route, Routes } from 'react-router-dom'
import About from './components/About'
import Login from './components/Login'
import Navbar from './components/Navbar'
import Home from './components/Home'
import './app.css';

const App = () => {
  return (
    <div className='full'>
      <Navbar />
      <Routes>
        <Route path="/s" element={<Sign />} />
        <Route path='/a' element={<About />} />
        <Route path='/l' element={<Login />} />
         <Route path='/' element={<Home />} />
      </Routes>
    </div>
  )
}

export default App