import { useState } from 'react'
import './App.css'

function App() {
  
// Learning purpose
  // const [name,setName]=useState('Raj')
  // function changeName()
  // {
  //   setName('Aman')
  // }
  // return (
  //   <>
  //    <h1>Hello, React! I'am {name}</h1>
  //    <button onClick={changeName}>click me</button>
  //   </>
  // )
  //Count 

  // const [read only count, write setCount]=useState(0);
  const [count,setCount]=useState(0);

  function increase()
  {
    setCount(count+1)
  }
  function decrease()
  {
    setCount(count-1)
  }

  // ye jab use karenge to hume previous state ka value milega aur hum uske basis pe new state set karenge.
  const [name,setName]=useState({Name :'Raj',Age:20});
  function changeName()
  {
    setName(previousState => ({...previousState,Name:'Aman'}))
   
  }
  //Batch update: Agar multiple state updates ek hi event me ho rahe hain, to React unhe batch me update karta hai, jisse performance improve hoti hai.
  const [count1,setCount1]=useState(0);
  function increase1()
  {
    setCount1(count1+1)
    setCount1(count1+1)
    setCount1(count1+1)
    //iss se ek hi event me multiple state updates ho rahe hain, to React unhe batch me update karega aur final value 1 hi milegi.
    //yaha agar count 3 baar badana hai to hume previous state ka value milega aur hum uske basis pe new state set karenge.
    setCount1(previousState => previousState + 1)
    setCount1(previousState => previousState + 1)
    setCount1(previousState => previousState + 1)
  }
  return(
    <>
     <h1>Count is :- {count} {name.Name}</h1>
     <button onClick={increase}>Increase Button</button>
     <button onClick={decrease}>Decrease Button</button>
     <button onClick={increase1}>Increase1 Button</button>
     <button onClick={changeName}>Change btn</button>
    </>
  )
}

export default App

/*
Hooks kya hai ?
Hooks ek function hai jo React ke features ko functional components me use karne ke liye allow karta hai. Hooks se hum state management, lifecycle methods, aur side effects ko functional components me easily handle kar sakte hain.
Types of Hooks:
1. useState: State management ke liye use hota hai.
2. useEffect: Side effects ko handle karne ke liye use hota hai.
3. useContext: Context API ko use karne ke liye use hota hai.
4. useReducer: Complex state logic ke liye use hota hai.
5. useRef: Mutable references create karne ke liye use hota hai.
6. useMemo: Expensive calculations ko optimize karne ke liye use hota hai.
7. useCallback: Functions ko memoize karne ke liye use hota hai.

1. useState Hook:
useState ek hook hai jo functional components me state management ke liye use hota hai. Iska syntax hai:
const [state, setState] = useState(initialValue);
Yahan, state current state value ko represent karta hai, aur setState function state ko update karne ke liye use hota hai. initialValue se state ka initial value set kiya jata hai. 

Batch update: Agar multiple state updates ek hi event me ho rahe hain, to React unhe batch me update karta hai, jisse performance improve hoti hai.
example:
     const [count, setCount] = useState(0);

*/   
