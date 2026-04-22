import {Button,TextField } from '@mui/material'
import React from 'react'

const Signup = () => {
  return (
    <div>
    <TextField label="name"variant='outlined'/><br /><br />
    <TextField label="email"varient='outlined'/><br /><br />
    <TextField label="password"varient='outlined'type='password'/><br /><br />
    <Button variant="contained">Signup</Button>
    </div>
  )
}

export default Signup