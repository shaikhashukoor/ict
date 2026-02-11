import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const Statebasics = () => {
    const[name,setName]=useState("")
    const [name1,setName1] = useState("")

       const inputHandler=(e)=>{
        console.log(e.target.value)
            setName1(e.target.value)
       }
       

               
               const buttonHandler=()=>{
                   setName(name1)
               
           }
    

  return (
    <div> 
        <br /><br /><br />
     
        <h2>hello {name}</h2>
        <TextField variant='outlined' onChange={inputHandler} /> <br /><br /> 
        <Button variant='contained' color='primary' onClick={buttonHandler}>submit</Button>
        </div>
  )
}

export default Statebasics