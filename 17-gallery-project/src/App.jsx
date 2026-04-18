import React from 'react'
import axios from 'axios'
import { useState } from 'react';
import Card from './components/Card';
import { useEffect } from 'react';
const App = () => {

  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1);

  const getData =async()=>{
    const response =await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setUserData(response.data);
    
  }
  useEffect(function(){
    getData()
  },[index])

  let printuserData =  <h3 className='text-gray-500  absolute text-xs top1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loding......</h3> ;
  if(userData.length>0){
    printuserData=userData.map(function(elem,idx){
      return <div key={idx}>
       <Card elem={elem}/>
      </div>
    })
  }
  return (
    <div className='min-h-screen w-full bg-black p-4 text-white'>
      
      <div className='flex flex-wrap gap-3 p-2'>
        {printuserData}
      </div>
      <div className='flex justify-center gap-6 p-4 items-center'>
        <button style={{opacity: index==1?0.6:1}}className='bg-orange-600 text-black cursor-pointer active:scale-95 font-semibold px-4 py-2 rounded-2xl p-4' onClick={()=>{
         if(index>1){
           setIndex(index-1)
         }
        }}>Previous</button>
        <h4>Page {index}</h4>
        <button className=' bg-orange-600 text-black  active:scale-95 cursor-pointer font-semibold px-4 py-2 rounded-2xl p-4' onClick={()=>{
          setIndex(index+1)
        }}>Next</button>
      </div>
    </div>
  )
}

export default App
