import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'
import Navbar from './components/NavBar'
import { Route, Routes } from 'react-router-dom'
import Data from './components/Data'
import Statebasics from './components/Statebasics'
import Counter from './components/Counter'
import Name from './components/Name'
import Cards from './components/Cards'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
      <Route path='/login' element={<Login/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/data' element={<Data/>}/>
      <Route path='/state' element={<Statebasics/>}/>
      <Route path='/counter' element={<Counter/>}/>
      <Route path='/name' element={<Name/>}/>
      <Route path='/cards' element={<Cards/>}/>

    </Routes>
    
    
    <Navbar/>
    </>
    
  
  )
}

export default App
