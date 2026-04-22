import React from 'react'
import { useState } from 'react'
import { Button, TextField} from '@mui/material'

const StateBasic =() => {
    var[name,setNAME] = useState("NEHA")
    const[a,seta]=useState()
    const inputHandler = (e) => {
    console.log(e.target.value)        
        setNAME(e.target.value)
    }

    const submit=()=>{
    seta(name)
}
    return(
        <div>
            <br /><br /><br />
            <h1>welcome{a}</h1>
            <TextField variant="outlined"onChange={inputHandler}/> <br /><br />
            <Button variant='contained' onclick={submit}>Add</Button>
        </div>
    )
}
export default StateBasic