import { createContext } from "node:vm";
import { useEffect,useState } from "react";

const PostContext=createContext()


const PostProvider=({children})=>{
const[post,setPost]=useState("")

useEffect(()=>{ 
    const fetching=async()=>{
try{

const result=await fetch("https://jsonplaceholder.typicode.com/posts")
const data=await result.json()
setPost(data)

}catch(err){
   //console.log(err.message);
    
}

    }
    
},[])

return(
    <PostContext.Provider value={post}>
{children}


    </PostContext.Provider>
)

}