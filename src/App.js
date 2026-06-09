
import HelloWorld from './components/HelloReact.js';
import Navbar from './components/Navbar.js';
import './App.css';
import Greeting from './components/Greeting.js';
import React, { useState } from 'react';

function App() {


  return (
   

    <div className="App">

      <Navbar/>
      <HelloWorld/>
      <br/> <Greeting/>
    


    </div>

  );
}






export default App;
