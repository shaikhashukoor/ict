import { Button, TextField } from '@mui/material'
import React from 'react'

const Signup = () => {
  return (
    <div><br /><br /><br />
    <h2>SIGNUP PAGE</h2>
       
    <TextField label="Name" variant="outlined" /><br/><br/>
    <TextField label="Email" variant="outlined" /><br/><br/>
    <TextField label="Password" variant="outlined" /><br/><br/>
    <Button variant="contained">Signup</Button>
</div>

  )
}

export default Signup