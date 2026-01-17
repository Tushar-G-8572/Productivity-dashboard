import React from 'react'
import Navbar from './Navbar'
import Weather from "../pages/Weather"
import Main from './Main'

const Home = () => {
  return (
    <div className="
      w-full 
      min-h-screen 
      p-2 
      overflow-x-hidden
    ">
      <Navbar />
      <Weather />
      <Main />
    </div>
  )
}

export default Home
