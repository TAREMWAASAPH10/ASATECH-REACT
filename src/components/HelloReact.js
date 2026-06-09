import React from 'react'

function HelloReact() {

var greeting = " Hello React, I am learning React and it's awesome! ";
const introduction = "Welcome to React World with ASAPH ASATECH";
const myStyle = {
  color: "blue",
  backgroundColor: "yellow",
  padding: "10px",
  fontFamily: "Arial"
};



  return (

    <div style={myStyle}>

     <div > <h1>{introduction}</h1> </div>

     <div>{greeting}</div>
    <div> <h1>I believe in hardwork not luck</h1> </div>



    </div>
  )
}


export default HelloReact
