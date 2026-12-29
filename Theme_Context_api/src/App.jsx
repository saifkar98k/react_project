import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Home from './page/Home'
import { ThemeContext } from './context/ThemeContext'
import ThemeProvider from './context/ThemeProvider'
function App() {


  return (
    <ThemeProvider>
       <>
       <Home/>
      
    </>
    </ThemeProvider>
   
  )
}

export default App;
