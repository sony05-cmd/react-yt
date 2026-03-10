import React from 'react'
import Section1 from './component/Section1/Section1'
import Section2 from './component/Section2/Section2'
const App = () => {
  const user =[
    {
      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Aanya – Curious mind with a love for clean design and creative ideas.',
      color:'orange',
      tag:'Satisfied'
    },
    {
      img:'https://media.istockphoto.com/id/2214215814/photo/focused-young-founder-working-on-laptop-in-modern-office.webp?a=1&b=1&s=612x612&w=0&k=20&c=v0RpFgWGdSTTZ6UK3GYpgLdtXDhlUG3JYg1D0vKO2-8=',
      intro:'Arjun – Calm, confident, and always focused on getting things done.',
      color:'yellow',
      tag:'Underserved'
    },
    {
        img:'https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
        intro:'Meera – Detail-oriented and passionate about learning new things',
        color:'green',
        tag:'Underbanked'
    },
    {
      img:'https://images.unsplash.com/photo-1587614298171-a223667e51c2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
      intro:'Riya – Problem solver who enjoys building and improving cool projects.',
      color:'red',
      tag:'Underserved'
    }
  ]
  return (
    <div>
      <Section1 user={user}/>
      <Section2/>
    </div>
  )
}

export default App
