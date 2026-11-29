import React from 'react'

const App = () => {
  const onchange = () => {
    console.log("Kuch to change hua hai..")
  }
 
  return (
    <div>
        <button onClick={() => alert('Hello')}>Click Me</button>
        <button onClick={() => console.log('Welcome')}>Click Me</button>
        <input type="text" onChange={onchange} />
        <input type="text" onChange={(e) => console.log(e.target.value)} />

    </div>
  )
}

export default App