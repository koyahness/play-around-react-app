import { useState, useEffect } from 'react';
import './App.css';


const names = ["ghost", "slime", "dragon", "goblin"];

function Greeting({ monster_name }) {

  return <div>
    <h1>Hello, {monster_name}</h1>
    </div>
}



export default function App() {
  const [name, setName] = useState(names[0]);
  const [index, setIndex] = useState(0);

    useEffect(() => {
      const interval = setInterval(() => {
        setIndex((prevIndex) => (prevIndex + 1) % names.length);
        setName(names[(index + 1) % names.length]);
      }, 2000);
      return () => clearInterval(interval);
    }, [index]);

  return <Greeting monster_name={name} />
}
