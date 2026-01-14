import React from 'react'
import './App.css'
import WeatherApp from './components/weather'

const App = () => {
  return (
    <div className='bg-black h-screen overflow-hidden text-white p-2 flex justify-center items-center'>
      <WeatherApp />
    </div>
  )
}

export default App
