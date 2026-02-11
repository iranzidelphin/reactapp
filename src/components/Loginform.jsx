import React from 'react'
import { useState } from 'react'


export default function Loginfrom({onsubmitdata}) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');


const handlesubmit = (e) => {
  e.preventDefault();
  const formdata = {
    name,
    email
  }
  onSubmitdata(formdata);

  if (!email && !name) {
    alert('Please fill in all fields');
  } else {

  }
}
  return (
    <div>
        <form action="" onSubmit={handlesubmit}>
            <input type="text" 
           value={name} 
           onChange={(e) => setName(e.target.value)}
className=''
            
            />
            <br />
            <input type="text"
            
            value={name}
            onChange={(e) => setEmail(e.target.value)}
            className=''
            />


        </form>
    </div>
  )
}
