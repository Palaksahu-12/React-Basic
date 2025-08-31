import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(0);

  const addValue = () => {
    setCounter(counter+1)
    if(counter >= 20){
      setCounter(counter);
      alert('Cannot add a value more than 20')
    }
  }

   const removeValue = () => {
       setCounter(counter-1);
    if(counter <= 0){
      setCounter(counter);
      alert('Cannot decrease a value more than 0');
    }
  }

  return (
    <>
      <h1>Counter</h1>
      <h2>counter value: {counter}</h2>

      <button  onClick={addValue}>Increase Value: {counter}</button>
      <br/>
      <br/>
      <button onClick={removeValue}>Decrease Value: {counter}</button>
    </>
  )
}

export default App
