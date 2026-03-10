import React from 'react'
import { ArrowRight } from 'lucide-react'
const RightCardContent = (props) => {
  return (
         <div className='h-full w-full absolute top-0 left-0  p-8 justify-between flex flex-col'>
        <h2 className='bg-white h-10 w-10 flex justify-center items-center text-1xl font-semibold rounded-full'>{props.id+1}</h2>
        <div>
            <p className='mb-8 text-shadow-2xs text-lg text-white leading-relaxed'>{props.intro}</p>
            <div className='flex items-center '>
                <button style={{background:props.color}} className=' text-white font-medium px-5 py-2 rounded-full '>{props.tag}</button>
                <button style={{background:props.color}} className=' px-4 py-2 rounded-full text-white font-medium'><ArrowRight /></button>
            </div>
        </div>
      </div>
  )
}

export default RightCardContent
