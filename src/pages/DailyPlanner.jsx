import React, { useContext, useEffect, useState } from 'react'
import Button from '../components/Button'
import { ThemeDataContext } from '../context/ThemeContext'

const DailyPlanner = () => {
  const { theme } = useContext(ThemeDataContext)

  const localData = JSON.parse(localStorage.getItem('daily-planner')) || []
  const [dailyActivity, setDailyActivity] = useState(
    localData.length ? localData : new Array(18).fill("")
  )

  useEffect(() => {
    localStorage.setItem(
      'daily-planner',
      JSON.stringify(dailyActivity)
    )
  }, [dailyActivity])

  const dummyArray = new Array(18).fill(0)
  let initailTime = 6

  return (
    <div
      className={`w-full p-3 ${
        theme === "dark" ? "bg-amber-950" : "bg-amber-100"
      }`}
    >
      {/* Header */}
      <div className="nav w-full p-4 flex text-center justify-between">
        <h1
          className={`text-4xl font-bold font-mono ${
            theme === "dark" ? "text-white" : "text-gray-900"
          }`}
        >
          Plan your Day to be more Productive
        </h1>
        <Button />
      </div>

      {/* Grid */}
      <div
        className={`rounded w-full grid grid-cols-2 gap-4 p-4 ${
          theme === "dark" ? "bg-amber-800" : "bg-amber-200"
        }`}
      >
        {dummyArray.map((_, index) => (
          <div
            key={index}
            className={`rounded p-2 ${
              theme === "dark" ? "bg-amber-950" : "bg-amber-300"
            }`}
          >
            <div
              className={`flex flex-col rounded p-1 ${
                theme === "dark" ? "bg-amber-950" : "bg-amber-300"
              }`}
            >
              <span
                className={`${
                  theme === "dark" ? "text-amber-600" : "text-amber-800"
                }`}
              >
                {initailTime++}:00-{initailTime}:00
              </span>

              <input
                value={dailyActivity[index]}
                onChange={(e) => {
                  const updated = [...dailyActivity]
                  updated[index] = e.target.value
                  setDailyActivity(updated)
                }}
                className={`ml-10 outline-0 border-0 text-2xl font-bold bg-transparent ${
                  theme === "dark" ? "text-white" : "text-gray-900"
                }`}
                placeholder="..."
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DailyPlanner
