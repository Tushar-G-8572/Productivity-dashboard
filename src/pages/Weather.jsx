import React, { useContext, useEffect, useState } from 'react'
import { getWeather } from '../api/weather.api'
import { DateTimeContext } from '../context/LiveDateTimeContext'

const Weather = () => {
  const [date, time] = useContext(DateTimeContext)
  const [weather, setWeather] = useState(null)

  const setData = async () => {
    const data = await getWeather()
    setWeather(data)
  }

  useEffect(() => {
    setData()
  }, [])

  if (!weather) {
    return (
      <div className="h-80 mt-4 flex items-center justify-center rounded-md w-full bg-gray-700 text-white">
        Loading weather...
      </div>
    )
  }

  return (
    <div
      className="h-80 mt-4 flex rounded-md gap-2 p-2 w-full"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1767536474726-55fd012dd09b)',
        backgroundSize: "cover",
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="left text-white h-full flex flex-col justify-around px-4 w-1/2">
        <div>
          <h2 className="text-3xl font-mono font-semibold">{date}</h2>
          <h1 className="text-2xl font-semibold">{time}</h1>
        </div>
        <h2 className="text-2xl font-semibold font-serif">
          {weather.name}
        </h2>
      </div>

      <div className="right text-white font-bold w-1/2 h-full flex flex-col justify-around px-4 text-right">
        <div>
          <h1 className="text-2xl">
            {Math.round(weather.main.temp - 273.15)}°C
          </h1>
          <h2 className="text-xl">{weather.weather[0].description}</h2>
        </div>

        <div>
          <p>Pressure: {weather.main.pressure}</p>
          <p>Humidity: {weather.main.humidity}</p>
          <p>Wind: {weather.wind.speed} km/h</p>
        </div>
      </div>
    </div>
  )
}

export default Weather
