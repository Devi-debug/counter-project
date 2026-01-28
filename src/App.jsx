import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [counter, setCounter] = useState(0);
  

  //let counter = 6; can ignore

  const addValue = ()=>{
    if(counter >= 0 && counter < 20){ // to make sure counter dont go above 20 while doing counter + 1.
      setCounter(counter + 1);
    }
    
  }

  const removeValue = () =>{
    if(counter > 0){ // to make sure counter doesn't go below 0 while doing counter - 1.
      setCounter(counter - 1);
    }
  }

  return (
    <>
    <h1>Devi prasanna sahoo</h1>
    <h2>counter value: {counter}</h2>

    <button
    onClick={addValue}
    >Add value</button> 
    <br />
    <button
    onClick={removeValue}
    >Remove value</button>
    </>
  )
}

export default App
