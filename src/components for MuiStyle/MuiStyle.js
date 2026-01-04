import React from 'react'
import { Button } from '@mui/material'

const MuiStyle = () =>{
    return (
        <>
        <div>MuiStyle</div>
        <Button variant="text" style={{
backgroundColor:"red"
        }}>Text</Button>
<Button variant="contained">Contained</Button>
<Button variant="outlined">Outlined</Button>
</>
    )
}
export default MuiStyle