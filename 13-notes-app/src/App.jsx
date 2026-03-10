import React from 'react'
import {useState} from 'react'

const App = () => {
  const [heading, setHeading] = useState('');
  const [details, setDetails] = useState('');
  const [task, setTask] = useState([]);
  const formSubmit=(e)=>{
    e.preventDefault()
    setHeading('')
    setDetails('')
    const copyTask=[...task]
    copyTask.push({heading,details})
    setTask(copyTask)
 
    
  }
  const deleteNote=(idx)=>{
    const copyTask=[...task]
    copyTask.splice(idx,1)
    setTask(copyTask)
  }
  return (
    <div className='h-screen  bg-black text-white lg:flex'>

      <form onSubmit={(e)=>{
        formSubmit(e)
      }} className='flex items-start lg:w-1/2  gap-4 flex-col  p-10'>
        <h1 className='text-4xl font-bold'>Add Notes</h1>
          <input 
          type="text" 
          placeholder='Enter Notes Heading' 
          className='px-5 py-2 w-full  border-2 rounded outline-none font-medium'
          value={heading} onChange={(e)=>{
            setHeading(e.target.value)
            
          }}
        />
        <textarea
        type="text" 
        placeholder='Write details' 
        className='px-5 h-20 flex items-start flex-row w-full outline-none py-2 border-2 font-medium rounded' value={details} onChange={(e)=>{
          setDetails(e.target.value)
        }}/>
        <button className='bg-white active:scale-95 outline-none w-full font-medium text-black px-5 py-2 rounded'>Add Notes</button>
        
        
      </form>
      <div className=' lg:border-l-2  lg:w-1/2  px-10 '>
      <h1 className='text-4xl font-bold mt-5'>Recent Notes</h1>
        <div className='flex  items-start justify-start flex-wrap gap-5 mt-6'>
          {task.map(function(elem,idx){

            return <div key={idx} className=" flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
              <div>
              <h3 className='leading-tight text-lg font-bold'>{elem.heading}</h3>
              <p className='mt-2 leading-tight text-xs font-medium text-gray-600'>{elem.details}</p></div>
              <button onClick={()=>{
                deleteNote(idx)
              }} className='bg-red-600 font-bold text-white rounded py-1 text-xs w-full cursor-pointer active:scale-95 '>Delete</button>
            </div>
          
          })}
          
        </div>

      
      </div>
    </div>
  )
}

export default App
