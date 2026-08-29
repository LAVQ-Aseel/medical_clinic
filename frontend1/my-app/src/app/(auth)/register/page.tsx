
"use client"

import React, { useState } from 'react'

 const Register = () => {
    const[email,setEmail]=useState("")
     const[password,setPassword]=useState("")

     const loging=()=>{
        console.log(email);
        console.log(password);
        
        
     }
  return (
    <>
    <h1>Welcome</h1>

    <input className='border '  type='text' placeholder='First name'/>
     <input type='text' placeholder='secound name'/>
     <input type='email' placeholder='email' onChange={(e)=>setEmail(e.target.value)}/>
     <input type='password' placeholder='password' onChange={(e)=>setPassword(e.target.value)}/>
    
    <button onClick={loging}>login</button>
    </>
  )
}
export default Register