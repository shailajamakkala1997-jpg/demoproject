import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Veg from './pages/Veg'
import NonVeg from './pages/NonVeg'
import Cart from './pages/Cart'

function App() {
  return (
    <BrowserRouter>
      <div>
        <Navbar />
        <hr />
        <main>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/about' element={<About/>}/>
            <Route path='/contact' element={<Contact/>}/>
            <Route path='/veg' element={<Veg/>}/>
            <Route path='/nonveg' element={<NonVeg/>}/>
            <Route path='/cart' element={<Cart/>}/>
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App