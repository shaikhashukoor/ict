import { Button } from '@mui/material'
import React, { useState } from 'react'

const Name = () => {
    var[a,op]=useState("")

    const s1=(e)=>{
            console.log(e.target.value)
                op("react")
       }
       const s2=(e)=>{
            console.log(e.target.value)
                op("javascript")
       }

    const s3=(e)=>{
            console.log(e.target.value)
                op(" nodejs")
    }
                            
  return (
    <div>
        <br /><br /><br />
        <h2>welcome to {a}</h2>
        <Button variant='contained' color="info" onClick={s1}>react</Button>&nbsp;&nbsp;
<Button variant='contained' color='success' onClick={s2}>javascript</Button>&nbsp;&nbsp;
<Button variant='contained' color='error' onClick={s3}>nodejs</Button>
    </div>
  )
}

export default Name