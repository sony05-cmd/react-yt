import React from 'react'
import { ArrowUpRight } from 'lucide-react'
const HeroText = () => {
  return (
    <>
    <div className='p-6'>
        <h3 className=' font-bold  text-5xl mb-10'>Prospective <br /><span className='text-gray-600'>customer</span> <br /> segmentation</h3>
        <p className='text-xl w-[90%] font-medium text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium vel eum vero alias maiores est deserunt quaerat esse officia a?.</p>
      </div>
      <div>
        <ArrowUpRight size={68}/>
      </div>
    </>
    
  )
}

export default HeroText
