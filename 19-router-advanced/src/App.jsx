import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import Men from './pages/Men'
import Women from './pages/Women'
import Kids from './pages/Kids'
import {Route,Routes} from 'react-router-dom'
import Notfound from './pages/Notfound'
import Courses from './pages/Courses'
import Coursedetails from './pages/Coursedetalis'
import Navigate from './components/Navigate'

const App = () => {
  return (
    <div className=' h-screen w-full text-white bg-black'>
      <Navbar/>
      <Navigate/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/courses' element={<Courses/>}/>
        <Route path='/courses/:id' element={<Coursedetails/>} />
        <Route path='/product' element={<Product/>} >
          <Route index element={<h1>Product Page</h1>} />
          <Route path='men' element={<Men/>} />
          <Route path='women' element={<Women/>} />
          <Route path='kids' element={<Kids/>} />
        </Route>
        <Route path='*' element={<Notfound />} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
