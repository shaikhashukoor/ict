import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'

const Data = () => {
   var[user,setuser]=useState([])
   axios.get("https://jsonplaceholder.typicode.com/users")
   .then((res)=>{
      setuser(res.data)
      console.log(user)
   })
  return (
    <div>
        <br /><br /><br /><br /><br />
        <TableContainer>
            <Table border={1} >
                <TableHead>
                  
                <TableRow>
                
                     <TableCell >name</TableCell>
                     <TableCell >username</TableCell>
                     <TableCell >email</TableCell>
                     <TableCell >city </TableCell>
                </TableRow>
                </TableHead>
                <TableBody>
                  {user.map((val)=>{
                     return(
                <TableRow>
                  <TableCell>{val.name}</TableCell>
                    <TableCell>{val.username}</TableCell>
                    <TableCell>{val.email}</TableCell>
                    <TableCell>{val.address.city}</TableCell>
                 </TableRow>  
                     )
                  })}
               {/* //      <TableCell>shaikha</TableCell>
               //      <TableCell>valanchery</TableCell>
               //      <TableCell>kkshaikha94@gamil.com</TableCell>
               //      <TableCell>malappuram</TableCell>
               //    */}
               {/* //   <TableRow>
               //      <TableCell>shadha</TableCell>
               //      <TableCell>edayoor</TableCell>
               //      <TableCell>shadha@gmail.com</TableCell>
               //      <TableCell>kochin</TableCell>
               //   </TableRow>  
               //   <TableRow>
               //      <TableCell>shahansha</TableCell>
               //      <TableCell>mukkam</TableCell>
               //      <TableCell>shahansha@gmail.com</TableCell>
               //      <TableCell>kottayam</TableCell>
               //   </TableRow>   */}
                



                </TableBody>
                </Table>
          </TableContainer>
    </div>
  )
}

export default Data