import React from'react';
import './Components/card.jsx'
import './App.css'
import Card from './Components/card.jsx';
import { user } from './Components/data.jsx';

function App() {
  
  return (
    <div className="card-container">
      {user.map((userData) => (
        <div key={userData.id}><Card user={userData} /></div>
      ))}
    </div>
  )
}

export default App
