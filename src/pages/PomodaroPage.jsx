import React, { useState, useEffect } from 'react'
import Button from '../components/Button'

const PomodaroPage = () => {
  const work_time = 25 * 60
  const break_time = 5 * 60

  const [timeLeft, setTimeLeft] = useState(work_time)
  const [sessionType, setSessionType] = useState("work")
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev === 1) {
          if (sessionType === "work") {
            setSessionType("break")
            return break_time
          } else {
            setSessionType("work")
            return work_time
          }
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning, sessionType])

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`
  }

  const resetTimer = () => {
    setIsRunning(false)
    setSessionType("work")
    setTimeLeft(work_time)
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-gray-800 to-black px-6 py-6">
      
      {/* Header */}
      <div className="w-full flex items-center justify-between mb-10">
        <h1 className="text-3xl font-serif font-semibold text-white">
          Study With Me
        </h1>
        <Button />
      </div>

      {/* Card */}
      <div className="flex justify-center">
        <div className="w-full max-w-lg rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-10 text-center">
          
          {/* Session Badge */}
          <div
            className={`inline-block px-6 py-2 mb-8 text-sm font-semibold rounded-full tracking-wide ${
              sessionType === "work"
                ? "bg-emerald-500/90 text-white"
                : "bg-blue-500/90 text-white"
            }`}
          >
            {sessionType === "work" ? "Focus Session" : "Break Time"}
          </div>

          {/* Timer */}
          <h2 className="text-7xl md:text-8xl text-white font-bold mb-10 tracking-wider">
            {formatTime(timeLeft)}
          </h2>

          {/* Controls */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => setIsRunning(true)}
              className="px-6 py-3 rounded-lg border border-white/30 bg-white/10 text-white font-semibold hover:bg-emerald-500/80 transition"
            >
              Start
            </button>

            <button
              onClick={() => setIsRunning(false)}
              className="px-6 py-3 rounded-lg border border-white/30 bg-white/10 text-white font-semibold hover:bg-yellow-500/80 transition"
            >
              Pause
            </button>

            <button
              onClick={resetTimer}
              className="px-6 py-3 rounded-lg border border-white/30 bg-white/10 text-white font-semibold hover:bg-red-500/80 transition"
            >
              Reset
            </button>
          </div>

          {/* Hint */}
          <p className="mt-8 text-sm text-gray-300">
            Stay focused for 25 minutes, then take a short break 🌱
          </p>
        </div>
      </div>
    </div>
  )
}

export default PomodaroPage
