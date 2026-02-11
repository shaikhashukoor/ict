import { Button } from '@mui/material'
import React, { useState } from 'react'

const Counter = () => {
        var[a,op]=useState(0)
        

        const plusop=()=>{
            op(a+1)
       }
       const minusop=()=>{
            op(a-1)
    
       }
  return (
    <div>
        <br /><br /><br />
        <h2>count: {a}</h2>
<Button variant='contained' color="error" onClick={plusop}>+</Button>&nbsp;&nbsp;
<Button variant='contained' color='error' onClick={minusop}>-</Button>
    </div>
  )
}

export default Counter