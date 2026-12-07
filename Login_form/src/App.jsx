import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Login from './User/LoginForm.jsx'


function App() {
   const [login,setlogin]=useState(false);
   const users = [
    { username: "Aarav", password: "aarav123" },
    { username: "Zayan", password: "zayan123" },
    { username: "Ayaan", password: "ayaan123" },
    { username: "Reyansh", password: "reyansh123" },
    { username: "Vihaan", password: "vihaan123" },
    { username: "Arham", password: "arham123" },
    { username: "Kabir", password: "kabir123" },
    { username: "Ishaan", password: "ishaan123" },
    { username: "Rayan", password: "rayan123" },
    { username: "Advik", password: "advik123" }
];


  return (
  <>
    {!login ? (
      <Login
        data={users}
        login={login}
        setlogin={setlogin}
      />
    ) : (
      <h1>Logged In</h1>
    )}
  </>
);
}
export default App;
