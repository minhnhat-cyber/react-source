import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png' 
import './App.css'
import Greetings from './components/Greetings' 
import { Route, Routes } from 'react-router-dom'
import Profile from './components/Profile.jsx'
import Register from './components/Register.jsx'
import List from './components/List.jsx'
import Myhobbies from './components/Myhobbies.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Greetings message="Hello, React!" />} />
      <Route path="/profile" element={<Profile message="Welcome to your profile!" />} />
      <Route path="/register" element={<Register message="Please fill out the registration form." />} />
      <Route path="/list" element={<List message="Here is the list of items." />} />
      <Route path="/myhobbies" element={<Myhobbies message="These are my hobbies." />} />
    </Routes>
  )
}

export default App