import React from 'react'
import { useState } from 'react'
import Button from './Button';

export default function Contactme({onSubmitData}) {
  const [setshow, setsetshow] = useState(false);


  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handlesubmit = (e) => {
    e.preventdefault();

    const fromdata = {
      name,
      email,
      subject,
      message
    }
onsubmitData(fromdata);


    if (!name || !email || !subject || !message) {
      alert('Please fill in all fields');
    }
    else if(!email.includes('@')) {
      alert('Please enter a valid email address');
    }
    else {
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }               
  }
    



  return (
<>
<form onSubmit={handlesubmit} className='text-white border-2 rounded-3xl w-200  relative bottom-40   left-80  bg-gray-900 '>
<h3 className='text-2xl font-bold text-center py-4'>Contact Me</h3>

<input type="text"
value={name}
onChange={(e) => setName(e.target.value)}
placeholder="enter your name here"
className="border border-gray-300 rounded-md px-4 py-2 mb-4 w-full h-12"


/> 



 <br />  <br />
<input type="email"
value={name}
onChange={(e) => setEmail(e.target.value)}
placeholder="enter your email here"
className="border border-gray-300 rounded-md px-4 py-2 mb-4 w-full h-12"


/>  <br />  <br />
<input type="text"
value={name}
onChange={(e) => setSubject(e.target.value)}
placeholder="enter your subject here"
className="border border-gray-300 rounded-md px-4 py-2 mb-4 w-full h-12"


/>  <br /> <br />
<input type="text"
value={name}
onChange={(e) => setMessage(e.target.value)}
placeholder="enter your message here"
className="border border-gray-300 rounded-md px-4 py-2 mb-4 w-full h-40 "


/>

  <Button text3="Submit"/>
</form>

</>
  )
}
