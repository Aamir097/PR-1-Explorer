import React from 'react'
import Button from '../components/Button.jsx';
import Children from '../components/Children.jsx';

const App = () => {

  const [count,setCount] = React.useState(0);

  console.log("render");

  return (
    <>
      <h2>Hello World</h2>
      <h2>count: {count}</h2>
      <Button onclick={()=>setCount(count + 1)}>Increment</Button>
      <Button onclick={()=>setCount(count - 1)}>Decrement</Button>
      <hr/>
    <Children name={"Aamir"} age={28} />

    </>
  )
}

export default App
