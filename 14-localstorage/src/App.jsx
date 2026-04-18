import React from 'react'

const App = () => {
const user=JSON.parse(localStorage.getItem('user'))
console.log(user);

  return (
    <div>
      app
    </div>
  )
}

export default App
