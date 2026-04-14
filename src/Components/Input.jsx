import React from 'react'
import "tailwindcss";
const Input = ({value}) => {
  return (<div >
    <input 
  type="text" 
  value={value}
  readOnly
  style={{display: "flex", height:"50px", width:"330px", border:"2px solid black", margin:"30px" }}
/> </div>
  )
}

export default Input
