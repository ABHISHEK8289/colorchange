import React, { useState } from 'react'


function Colochange() {
  const [divStyle,setDivStyle ]= useState({height:'100vh',backgroundColor:''})

  // let divStyle = {height:'100vh', backgroundColor:""}
  
  const changeColor = (btnColor)=>{
    setDivStyle({height:'100vh',backgroundColor:btnColor})
   
   
  }
    
  return (
    <div style={divStyle} className='d-flex justify-content-center align-items-center border rounded p-5 m-5'>
            <button onClick={()=>changeColor('red')} className='btn btn-danger mx-2'> RED </button>
            <button onClick={()=>changeColor('green')} className='btn btn-success mx-2'> GREEN</button>
            <button onClick={()=>changeColor('blue')} className='btn btn-primary mx-2'> BLUE</button>
           <button onClick={()=>changeColor('yellow')} className='btn btn-warning '> YELLOW</button>
          <button onClick={()=>changeColor('black')} className='btn btn-dark mx-2'> BLACK</button>


    </div>
    
  )
  
}

export default Colochange