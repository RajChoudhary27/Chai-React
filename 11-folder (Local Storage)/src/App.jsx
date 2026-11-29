import React from 'react'

const App = () => {
  // localStorage.clear
  //It is used to store data in the browser's local storage, which allows you to persist data across page reloads and browser sessions. The data stored in local storage is specific to the domain and can be accessed using JavaScript.
  localStorage.setItem('name','Raj')

  // it is used to retrieve data from the browser's local storage.
  const name=localStorage.getItem('name')
  console.log(name)

  //clear the local storage
  localStorage.clear()

  // remove a specific item from the local storage
  localStorage.removeItem('name')

  //Alomost we have to store in object in local storage, but local storage can only store strings. So we have to convert the object into a string using JSON.stringify() before storing it in local storage. And when we retrieve the object from local storage, we have to convert it back into an object using JSON.parse().
  const user={Name:'Raj',Age:20}
  localStorage.setItem('user',JSON.stringify(user))
  const user1=JSON.parse(localStorage.getItem('user'))
  console.log(user1)
  console.log(user1.Name)
  console.log(user1.Age)
  return (
    <div>App</div>
  )
}
  

export default App