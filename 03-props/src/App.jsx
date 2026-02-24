import React from 'react'
import Card from './compo/Card'
const App = () => {
  return (
    <div className='parent'>
      <Card user="sony" age={18} img = "https://plus.unsplash.com/premium_photo-1664299749481-ac8dc8b49754?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGNhdHxlbnwwfHwwfHx8MA%3D%3D"/>
      <Card user ="suju" age = {19} img="https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGlvbnxlbnwwfHwwfHx8MA%3D%3D"/>
    </div>
  )
}

export default App
