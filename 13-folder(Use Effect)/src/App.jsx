// UseEffect
//In React, the useEffect hook is used to perform side effects in functional components. It allows you to run code after the component has rendered, and it can be used for tasks such as fetching data, subscribing to events, or manually changing the DOM. The useEffect hook takes two arguments: a function that contains the side effect code, and an optional array of dependencies that determine when the effect should run. If the dependencies array is empty, the effect will only run once after the initial render. If it contains variables, the effect will run whenever those variables change.

//Example of useEffect hook in React:
import React, { useState, useEffect } from 'react';

const App = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []); // Empty dependency array means this effect runs once after the initial render

  return (
    <div>
      {data.map((item) => (
        <div key={item.id}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </div>
      ))}
    </div>
  );
};

export default App;

//Type of useEffect
//1. useEffect with no dependencies: This effect runs after every render of the component, regardless of any state or prop changes. It is useful for performing side effects that need to happen on every render, such as logging or updating the DOM.

//2. useEffect with an empty dependency array: This effect runs only once after the initial render of the component. It is useful for performing side effects that only need to happen once, such as fetching data from an API or setting up event listeners.

//3. useEffect with specific dependencies: This effect runs whenever any of the specified dependencies change. It is useful for performing side effects that depend on certain state or prop values, such as updating the UI based on user input or responding to changes in data.