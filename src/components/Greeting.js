import React from 'react'
import { useState } from 'react';



export default function Greeting() {

 function Sayhi(name) {
    alert(`Hello, ${name}!`);
  }

  const [City, setCity] = useState("");

  function submitHandler(e) {
    e.preventDefault();
    document.querySelector('.city-name').textContent = `Your city is ${City}`;
  }

  return (
      <div>

  <button onClick={() => Sayhi('ASAPH ASATECH')} className='btn'>

    <h1> Greet</h1>
    </button>
    
    <br/>

      <form onSubmit = {submitHandler}>
    
      <label htmlFor="city">Enter your city:</label>
      <input type="text" value={City} onChange={(e) => setCity(e.target.value)}/>
    
      <button type="submit">Submit</button>

      </form>

  <div className="city-name"></div>

  



      </div>
  )
}
