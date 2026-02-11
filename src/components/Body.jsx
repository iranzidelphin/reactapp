import React from 'react'
import Button from './Button'
import Contactme from './Contactme'
export default function Body() {
  return (
    <>
  
<div className='relative left-20  top-30 text-sans font-bold text-white'>
        <p className="text-2xl">Hello</p>
  <h1 className="text-5xl">
        I am Denko <br /> Fullstack Developer
      </h1>

      <p className="text-2xl">
        I am skilled in creating interactive websites with React and use Node.js in the backend
      </p>
      <Button text2="Hire me"/>
</div>
 {/* <Contactme />  */}



 <Contactme />
    </>
  )
}

