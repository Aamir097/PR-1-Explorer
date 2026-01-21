import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const increment=()=>{
    const newcount=count+1;
    setCount(newcount);
    localStorage.setItem('count',newcount);
  }

   const decrement=()=>{
    const newcount=count-1;
    setCount(newcount);
    localStorage.setItem('count',newcount);
  }

  return (
    <>
      <h2>Counter :{count}</h2>
      <div>
      <input type="number"/>
      </div>
      

      <div>
      <button type="button" onClick={()=>setCount(count+1)}>Increment</button>
      <button type="button" onClick={()=>setCount(count-1)}>Decrement</button>
      </div>
    
    </>
  )
}

export default App
