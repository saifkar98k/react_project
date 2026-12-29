
import './App.css'

import Home from './component/Home.jsx'


import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/:id" element={<Home/>} />
    </Routes>
  )
}

export default App
