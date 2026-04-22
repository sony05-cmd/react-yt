import React from 'react'
import Nav2 from './Nav2'
import { useContext } from 'react'
import { ThemeDataContext } from '../context/Themecontext'

const Navbar = () => {
    const [theme] = useContext(ThemeDataContext)
    
  return (
    <div className={theme}>
      <h1>Sony's</h1>
      <Nav2 theme={theme}/>
    </div>
  )
}

export default Navbar
