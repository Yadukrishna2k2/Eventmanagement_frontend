import { Route, Router, Routes } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import Login from './components/Login'
import Register from './components/Register'

function App() {

  return (
    <>
      <div>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/events' element={<Home />} />
          <Route path='/about' element={<Home />} />
          <Route path='/contact' element={<Home />} />
        </Routes>
      </div>
    </>
  )
}

export default App
