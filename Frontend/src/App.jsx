import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Cars from './Pages/Cars'
import MyBooking from './Pages/MyBooking'
import Contact from './Pages/Contact'
import Details from './Pages/Details'
import Order from './Pages/Order'
import Slice from './Pages/Slice'



function App() {
  return (
    <Router>
      <Routes>
        <Route path='' element={<Home/>}/>
        <Route path='/Cars' element={<Cars/>}/>
        <Route path='/MyBooking/:id' element={<MyBooking/>}/>
        <Route path='/Contact' element={<Contact/>}/>
        <Route path='/Details/:id' element={<Details/>}/>
        <Route path='/Order' element={<Order/>}/>
        <Route path='/slice' element={<Slice/>}/>
      </Routes>
    </Router>
  )
}

export default App
