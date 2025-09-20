import React from 'react'
import {Route, Routes} from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Agent from './pages/Agent'
import CsvUpload from './pages/CsvUpload'
import {AuthProvider} from './context/AuthContext'
const App = () => {
  return (
    <div>
      <AuthProvider>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/agents' element={<Agent />} />
        <Route path='/upload' element={<CsvUpload />} />
      </Routes>
      </AuthProvider>
    </div>
  )
}

export default App
