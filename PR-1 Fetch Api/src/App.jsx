import React, { useEffect, useState } from 'react'

const App = () => {

  const [user,setUser]=useState([]);
  const handleApi=async()=>{
    try {
      const res=await fetch('https://jsonplaceholder.typicode.com/users')
      const data=await res.json();
      setUser(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(()=>{
    handleApi();
  },[])

  console.log('render..');
  console.log(user);
  

  return (
  <>
        <h1>HELLO USER</h1>

  <table border="1">

    <thead>
      <tr>
        <th>Name</th>
        <th>Email</th>
        <th>City</th>
      </tr>
    </thead>

    <tbody>
      {user.map((u) => (
        <tr key={u.id}>
          <td>{u.name}</td>
          <td>{u.email}</td>
          <td>{u.address.city}</td>
        </tr>
      ))}
    </tbody>
  </table>

  </>
  )
}

export default App