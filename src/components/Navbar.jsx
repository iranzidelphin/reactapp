import React from 'react'

import Button from './Button'

export default function Navbar() {
  return (
 <>

<h1 className='text-yellow-500 font-bold text-2xl text-7xl relative left-20 text-white text-sans'>W.</h1>

<div className='flex px-70 list-none relative bottom-10 left-30 text-white'>
    <li className='px-10 hover:text-white hover:bg-yellow-500 rounded-3xl'>Home</li>
    <li className='px-10 hover:text-white hover:bg-yellow-500 rounded-3xl'>About</li>
    <li className='px-10 hover:text-white hover:bg-yellow-500 rounded-3xl'>Portfolio</li>
    <li className='px-10 hover:text-white hover:bg-yellow-500 rounded-3xl'>Client</li>
</div>


<Button text1="Contact me" />

 </>
  )
}
