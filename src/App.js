import { useState, useEffect } from 'react';
import './App.css';


const monster_array = ["ghost", "slime", "dragon", "goblin"];

function Greeting({ name }) {

  return <div>
    <h1>Hello, {name}</h1>
    </div>
}



export default function App() {
  const [name, setName] = useEffect(names[0]);
  const [index, setIndex = useEffect(0);

    useEffect(() => {
      const interval = setInterval(() => {
        setIndex((prevIndex) => (prevIndex + 1) % names.lenght)
      })

    }
  
  )

  return <Greeting name="world" />
}
