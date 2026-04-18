import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react';
const App = () => {
  const [num, setNum] = useState(0);
  const [num2, setNum2] = useState(100);
  useEffect(function(){
    console.log('use effect is running');
  },[num])
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  function aChange(){
    console.log('a is changing');
  }
  function bChange(){
    console.log('b is changing');
  }
  useEffect(()=>{
    console.log('useEffect is running');
    aChange()
  },[a])
  return (
    <>
    <div>
      <h1>num {num}</h1>
      <h1>num2 {num2}</h1>
      <button onMouseOver={()=>{
        setNum(num+1)
      }}
      onMouseLeave={()=>{
        setNum2(num+10)
      }}>Click</button>
    </div>
    <div>
      <h1>{a}</h1>
      
      <button onClick={()=>{
        setA(a+1)
      }}>Change A</button>
      <h1>{b}</h1>
      <button onClick={()=>{
        setB(b-1)
      }}>Change B</button>
    </div>
    </>
  )
}

export default App
