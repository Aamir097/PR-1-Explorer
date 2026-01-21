import React, { useEffect, useState } from 'react';

const App = () => {
  const [count,setCount]=useState(0);
  const [isLogin,setLogin]=useState(false);



  useEffect( ()=>{
    console.log("Component Mount");
  },[]);

   useEffect( ()=>{
    if(isLogin){
       console.log("Login Success");
    }
  },[isLogin]);

    useEffect( ()=>{
    if(isLogin){
       console.log("Count Value Changed");
    }
  },[count]);

  return(
    <>
      {isLogin==false ? <h2>Please Login to see the count</h2> : <h2>Welcome</h2>}
      <button type="button" onClick={()=>setLogin(true)}>Login</button>
      {isLogin==true 
      ?
      <h2>
        <div>Count:{count}</div>
        <button type="button" onClick={()=>setCount(count+1)}>Increment</button>
        <button type="button" onClick={()=>setCount(count-1)}>Decrement</button>
      </h2>
      :
      null  
    }
    </>
  )
}

export default App 