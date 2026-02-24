import React from 'react'
import Card from './comp/Card'
import Navbar from './comp/Navbar'


const App = () => {
  const user ='walter white'
  return (
    <>
    <Navbar />
    <Card />
    <div>
      <h1>Hello everyone I am {user}</h1>
    </div>
    </>
  )
}

export default App
