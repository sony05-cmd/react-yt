import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex px-8 py-4 items-center bg-cyan-500 justify-between'>
      <h2 className='text-2xl font-bold'>Sony's</h2>
      <div className='gap-10 flex'>
        <Link className='text-lg font-medium' to='/'>Home</Link>
        <Link className='text-lg font-medium' to='/about' >About</Link>
        <Link className='text-lg font-medium' to='/courses' >Courses</Link>
        <Link className='text-lg font-medium' to='/product'>Product</Link>
        
      </div>
    </div>
  )
}

export default Navbar
