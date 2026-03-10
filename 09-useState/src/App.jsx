import { useState } from "react"


const App = () => {
  const [a, seta] = useState(45);
  const [name, setname] = useState('sony');
  const [num, setnum] = useState([10,20,30,40,50]);
  function changeaa(){
    seta(10)
    setname('sonika')
    setnum([60,70,80,90,100])
  }
  const [val, setval] = useState(0);
  function increaseVal(){
    setval(val+1)
    
  }
  function decreaseVal(){
    setval(val-1)
    
  }
  function jump(){
    setval(val+5)
    
}
  return (
    <>
    <div>
        <h1>Value of a is {a} <br />{num}<br />name :{name}</h1>
        <button onClick={changeaa}>Click</button>
    </div>
    <br />
    <div className="box">
      <h1>{val}</h1>
      <button id="in" onClick={increaseVal}>Increase</button>
      <button id="de" onClick={decreaseVal}>Decrease</button>
      <button id="ju" onClick={jump}>Jump by 5</button>
    </div>
    </>
    
  )
}

export default App
