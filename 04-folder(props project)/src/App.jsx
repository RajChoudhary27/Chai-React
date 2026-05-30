import React from'react';
import './Components/card.jsx'
import './App.css'
import Card from './Components/card.jsx';

function App() {
  
  return (
    <div className="card-container">
      <div><Card user='Chloe Harrison'/></div>
      <div><Card user='John Doe'/></div>
      <div><Card user='Jane Smith'/></div>
      <div><Card user='Bob Johnson'/></div>
      <div><Card user='Alice Brown'/></div>
      <div><Card user='Charlie Wilson'/></div>
      <div><Card user='David Davis'/></div>
      <div><Card user='Emily Wilson'/></div>
      <div><Card user='Frank Miller'/></div>
    </div>
  )
}

export default App
