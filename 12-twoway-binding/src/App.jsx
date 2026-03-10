import React from 'react'
import { useState } from 'react'
const App = () => {
  const formSubmitted=(e)=>{
    e.preventDefault()
    console.log('submitted by',title);
  }
  const [title, setTitle] = useState('');
  return (
    <div>
      <form onSubmit={(e)=>{
        formSubmitted(e)
      }}>
        <input type="text" placeholder='Enter your name' value={title} onChange={(e)=>{
          setTitle(e.target.value)
        }} />
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default App
