import { Button,TextField } from '@mui/material'      
import React from 'react'
const Login = () => {
  return (
    <div>
    <h1>login page</h1>
    <input type="text" placeholder="username" /><br /><br />
    <input type="password"placeholder="password"/><br /><br />
    <button>login</button>
    </div>
  )
}

export default Login