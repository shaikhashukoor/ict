import { AppBar, Button, Toolbar, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <AppBar>
        <Toolbar>
          <h3>myapp</h3>&nbsp;&nbsp;
          <Link to='/login' >
          <Button variant="contained"  color="secondary">login</Button>&nbsp;
          </Link>
          <Link to='/signup'>
          <Button variant="contained" color="secondary">signup</Button>&nbsp;
          </Link>
           <Link to='/data' >
          <Button variant="contained"  color="secondary">data</Button>&nbsp;
          </Link>
          <Link to='/state' >
          <Button variant="contained"  color="secondary">state</Button>&nbsp;
          </Link>
          <Link to='/counter' >
          <Button variant="contained"  color="secondary">counter</Button>&nbsp;
          </Link>
          <Link to='/name' >
          <Button variant="contained"  color="secondary">name</Button>&nbsp;
          </Link>
          <Link to='/cards' >
          <Button variant="contained"  color="secondary">cards</Button>&nbsp;
          </Link>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            myapp
          </Typography>
        </Toolbar>
      </AppBar>
   
    </div>
  )
}

export default Navbar