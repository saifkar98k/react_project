import { useState } from 'react';
import Welcome from './pages/Welcome';
import './App.css';


function App() {
  // 1. Move useState INSIDE the App component
  const [count, setCount] = useState(0);

  // 2. Remove the parameter so it uses the state variable 'count' (or use functional update)
  function handleClick() {
    setCount((prevCount) => prevCount + 1);
  }

  const users = [
    {
      name: "saif",
      age: 22,
      interest: "dbms",
      role: "Database Enthusiast",
      bio: "Passionate about relational schemas, SQL query optimization, and scalable backend architecture.",
      location: "Mumbai"
    },
    {
      name: "aya",
      age: 24,
      interest: "web development",
      role: "Frontend Developer",
      bio: "Builds responsive React interfaces with a strong focus on UI accessibility and modern CSS.",
      location: "Pune"
    },
    {
      name: "rohan",
      age: 21,
      interest: "machine learning",
      role: "AI Researcher",
      bio: "Exploring neural networks, predictive modeling, and data-driven automation pipelines.",
      location: "Bengaluru"
    }
  ];

  return (
    <>
      <Welcome user={users} />
      <div className="counter">
        <button className="user-card" onClick={handleClick}>
          Click here ({count})
        </button>
      </div>
    </>
  );
}

export default App;