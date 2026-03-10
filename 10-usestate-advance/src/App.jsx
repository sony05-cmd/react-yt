import React from 'react'
import { useState } from 'react';
const App = () => {
  const [num, setnum] = useState({user:'Sony',age:20});
  const [arr, setArr] = useState([10,20,30]);
  const [val, setVal] = useState(10);
  const Clicked=()=>{
    setnum((prev=>({
      ...prev,
      user:'Sonika S',
      age:23
    })))
  }
  const Clicked2=()=>{
    setArr(prev=>[...prev,5])
  }
  const btnClick = ()=>{
    setVal(prev=>(prev+1))
    setVal(prev=>(prev+1))
  }
  return (
    <div>
      <h1>{num.user},{num.age}</h1>
      <button onClick={Clicked}>Click</button>
      <h1>{arr}</h1>
      <button onClick={Clicked2}>Click</button>
      <h1>{val}</h1>
      <button onClick={btnClick}>Click</button>
    </div>
  )
}

export default App
