"use client"
import React, { useState } from 'react'

const Login = () => {
const[userName,setUserName]=useState("")
const[password,setPassword]=useState("")
const loging=()=>{
    console.log(userName);
    console.log(password);
    
    
}

  return (
    
    <div className='flex flex-col'><input  type='text' placeholder='userName' onChange={(e)=>setUserName(e.target.value)}/> 
    <input type='password' placeholder='password' onChange={(e)=>setPassword(e.target.value)}/>
    <button onClick={loging}>login</button>
    </div>
   
   
  )
}
export default Login