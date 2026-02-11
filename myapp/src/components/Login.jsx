import { Button, TextField } from '@mui/material'
import React from 'react'

const Login = () => {
  return (

    <div> 
        <br /><br /><br />
        <h2>LOGIN PAGE</h2>
    <TextField label="Email" variant="outlined" /><br/><br/>
    <TextField label="Password" variant="outlined" /><br/><br/>
    <Button variant="contained">Login</Button>
    </div>
  )
}

export default Login