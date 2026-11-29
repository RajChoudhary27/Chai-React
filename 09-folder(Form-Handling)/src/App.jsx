import React from 'react'

const App = () => {
  const SubmitHandler = (event) => {
    event.preventDefault();
    console.log('Form submitted');
  }

  return (
    <div className='form'>
      
      <form onSubmit={SubmitHandler}>
        <input type="text" placeholder='Enter your name' />
        <input type="text" placeholder='Enter your age' />
        <button >Submit</button>
      </form>
      
      {/* <form onSubmit={(e) => {
        submitHandler(e);
      }}>
        <input type="text" placeholder='Enter your name' />
        <input type="text" placeholder='Enter your age' />
        <button >Submit</button>  
      </form> */}
      

    </div>
  )
}
   

export default App

/*
Isme apan form handling karenge, jisme apan input field me jo bhi value enter karenge usko apan state me store karenge aur submit button pe click karne pe usko console me print karenge. 
jo default behavior hai form ka wo ye hai ki jab apan submit button pe click karenge to page reload ho jayega, isko rokne ke liye apan event.preventDefault() ka use karenge.
*/ 