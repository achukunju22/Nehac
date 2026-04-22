import { Button } from '@mui/material'
import { useState } from 'react'
const Name = () => {
    const[Text,setText]=useState("")
  return (
    <div>
        <h1>welcome to {Text}</h1>
        <br /><br /><br /><br />
        <Button variant="contained" color='succes' onClick={()=>setText("react")}>react</Button>&nbsp;&nbsp;
        <Button variant="contained" color='error' onClick={()=>setText("javascript")}>javascript</Button>&nbsp;&nbsp;
        <Button variant="contained" color='warning' onClick={()=>setText("HTML")}>HTML</Button>&nbsp;&nbsp;
    </div>
  )
}

export default Name