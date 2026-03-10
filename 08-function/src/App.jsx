import React from 'react'

const App = () => {

  const onScroll=(elem)=>{
    console.log('speed at',elem);
    
  }
  function onclicked(val){
    console.log('clicked');
    
  }

  return (
    <div onWheel={(elem)=>{
      onScroll(elem.deltaY)
      
    }}>
    <div className="page1">
      <button onClick={function(elem){
        onclicked(elem.target)
      }}>click</button>
    </div>
    <div className="page2"></div>
    <div className="page3"></div>
    </div>
    
  )
}

export default App
