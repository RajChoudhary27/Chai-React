import React from 'react'
import { useState } from 'react';
import axios from 'axios';
//old fetch method which is not used in react anymore due to the introduction of axios and other libraries for API calling.
const fetchData = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}
// Modern way to call API in react is using axios library which is more powerful and easy to use than fetch method.


const App = () => {
  const [datafromapi, setDatafromapi] = useState([]);
const data = async () => {
  
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
    console.log(response.data);
    setDatafromapi(response.data);
  } catch (error) {
    console.error('Error fetching data:', error);
  }}
  return (
    <div>
      <button onClick={fetchData}>Fetch Data through Fetch</button>
      <button onClick={data}>Fetch Data through Axios</button>
      <div>
        {datafromapi.map((item) => (
          <div key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))} 
      </div>
    </div>
  )
}

export default App