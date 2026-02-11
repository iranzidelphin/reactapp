import React from 'react'
import Navbar from './components/Navbar'
import Body from './components/Body'
import denkoimg from './components/denkoimg.png'


export default function App() {
  return (
    <>

    <div  className="min-h-screen bg-cover bg-center"
  style={{ backgroundImage: `url(${denkoimg})` }}>
      <Navbar />

      <Body />
    </div>
    </>
  )
}
