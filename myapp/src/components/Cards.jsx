import { Button, Card, CardActions, CardContent, CardMedia, Grid, Typography } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'

const Cards = () => {
   var[card,setcard]=useState([])
   axios.get("https://fakestoreapi.com/products")
   .then((res)=>{
      setcard(res.data)
      console.log(card)
   })

  return (
    <div>
        <Grid container spacing={0}>
        {card.map((val)=>{
            return(
         <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={val.image}
        title=""
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
         {val.title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {val.description}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
       
      </CardActions>
    </Card>
    
     )})}
  );
</Grid>
    </div>
    
  )
}

export default Cards