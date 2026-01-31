// General
import React from 'react'
import { Route, Routes } from 'react-router-dom'
// Components
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Guide from './pages/Guide'
import Explore from './pages/Explore'
import About from './pages/About'

export default function App() {
  return (
    <React.Fragment>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/guide' element={<Guide/>}/>
        <Route path='/explore' element={<Explore/>}/>
        <Route path='/about' element={<About/>}/>
      </Routes>
      <Footer/>
    </React.Fragment>
  )
}
