import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navigate = () => {
    const navi = useNavigate()
  return (
    <div className='px-5 py-2 bg-cyan-800'>
      <button onClick={()=>{
        navi('/')
      }}className='px-4 py-2 m-2 bg-emerald-800 rounded cursor-pointer active:scale-95'>Return to Home Page</button>
      <button onClick={()=>{
        navi(-1)
      }}className='px-4 py-2 m-2 bg-emerald-800 rounded cursor-pointer active:scale-95'>Back</button>
      <button onClick={()=>{
        navi(+1)
      }}className='px-4 py-2 m-2 bg-emerald-800 rounded cursor-pointer active:scale-95'>Next</button>
    </div>
  )
}

export default Navigate
