import React, { useContext, useEffect, useState } from 'react'
import { getMotivationApi } from '../api/weather.api'
import Button from '../components/Button'
import { ThemeDataContext } from '../context/ThemeContext'

const Motivation = () => {
  const { theme } = useContext(ThemeDataContext)
  const [motivation, setMotivation] = useState(null)

  const getMotivation = async () => {
    const data = await getMotivationApi()
    setMotivation(data)
  }

  useEffect(() => {
    getMotivation()
  }, [])

  if (!motivation) {
    return (
      <div className="h-screen flex items-center justify-center text-lg">
        Loading motivation...
      </div>
    )
  }

  return (
    <div
      className={`min-h-screen flex items-center justify-center relative px-4 ${
        theme === "dark" ? "bg-gray-900" : "bg-gray-100"
      }`}
    >
      {/* Navbar Button */}
      <div className="absolute top-6 right-6">
        <Button />
      </div>

      {/* Card */}
      <div
        className={`max-w-3xl w-full rounded-2xl p-8 md:p-12 shadow-2xl backdrop-blur-xl border ${
          theme === "dark"
            ? "bg-white/10 border-white/20 text-white"
            : "bg-white border-gray-200 text-gray-900"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm uppercase tracking-widest text-amber-500 font-semibold">
            Daily Motivation
          </h2>
          <span className="text-3xl">✨</span>
        </div>

        {/* Quote */}
        <blockquote className="relative">
          <span className="absolute -top-6 -left-2 text-6xl text-amber-400 opacity-30">
            “
          </span>

          <p className="text-2xl md:text-3xl font-serif leading-relaxed text-center px-6">
            {motivation.quote}
          </p>

          <span className="absolute -bottom-10 right-0 text-6xl text-amber-400 opacity-30">
            ”
          </span>
        </blockquote>

        {/* Divider */}
        <div className="flex justify-center my-8">
          <div className="h-1 w-20 bg-amber-500 rounded-full" />
        </div>

        {/* Author */}
        <div className="text-right">
          <span
            className={`inline-block px-6 py-2 rounded-full text-sm font-semibold ${
              theme === "dark"
                ? "bg-amber-900 text-white"
                : "bg-amber-200 text-amber-900"
            }`}
          >
            — {motivation.author}
          </span>
        </div>
      </div>
    </div>
  )
}

export default Motivation
