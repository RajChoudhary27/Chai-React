import React from 'react'
import { useState } from 'react'

const App = () => {

  const [title,settitle]=useState('');
  const submit=(e)=>{
    e.preventDefault()
    console.log("Form submitted....")
    settitle('')

  }
  return (
    <div>
      <form  onSubmit={(e)=>{submit(e)}}>
        <input type="text" placeholder='Enter Your Name' 
        value={title}
        onChange={(e)=>{
             settitle(e.target.value)
         
        }}></input>
        <button>Submit</button>
      </form>

    </div>
  )
}

export default App

/*
 * Two Way Binding in React
matlab apan kuch nahi karenge react ko bolenge ki kare.
jaise apan input field me kuch type karenge to wo value state me store ho jayegi aur agar apan state ka value change karenge to wo input field me reflect hoga.

in short, Two way binding means keeping the UI and the underlying data in sync.
 */