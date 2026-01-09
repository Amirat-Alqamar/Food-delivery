import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Header from './components/Header/Header'
// import { Outlet } from 'react-router/dom'; 
import {Routes ,Route} from 'react-router-dom'
import Footer from './Footer/Footer'
import AppDownload from './components/AppDownload/AppDownload'
import Login from './components/Login/Login'
function App() {
  
  const [count, setCount] = useState(0);
  const [showLogin , setShowLogin] = useState(false);
  return (
    <>
    {showLogin?<Login  setShowLogin={setShowLogin}/>: <></>}
    <div className='app'>
    <Navbar setShowLogin={setShowLogin}/>
    {/*  */}
    <Routes>
    <Route path='/' element={<Home/>} />
    <Route path='/cart' element={<Cart/>} />
    <Route path='/order' element={<PlaceOrder/>} />
    </Routes>
    </div>
    {/* <AppDownload/> */}
    <Footer/>
</>
  )
}

export default App
