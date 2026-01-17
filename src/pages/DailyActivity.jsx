import React, { useContext, useEffect, useState } from 'react'
import Button from '../components/Button'
import { ThemeDataContext } from '../context/ThemeContext';

const DailyActivity = () => {
  const { theme } = useContext(ThemeDataContext);

  const localData = JSON.parse(localStorage.getItem('daily-planner')) || [];
  const [dailyWork, setDailyWork] = useState(
    localData.length ? localData : new Array(18).fill("")
  );

  const completedTask = (taskIndex) => {
    const updated = [...dailyWork];
    updated[taskIndex] = "";
    setDailyWork(updated);
  };

  useEffect(() => {
    localStorage.setItem("daily-planner", JSON.stringify(dailyWork));
  }, [dailyWork]);

  let initialTime = 6;

  return (
    <div
      className={`w-full p-3 ${
        theme === "dark" ? "bg-amber-950" : "bg-amber-100"
      }`}
    >
      {/* Navbar */}
      <div className="nav w-full p-4 flex text-center justify-between">
        <h1
          className={`text-4xl font-bold font-mono ${
            theme === "dark" ? "text-white" : "text-gray-900"
          }`}
        >
          Modify Your Daily Activity
        </h1>
        <Button />
      </div>

      {/* Grid */}
      <div
        className={`rounded w-full grid grid-cols-2 gap-4 p-4 ${
          theme === "dark" ? "bg-amber-800" : "bg-amber-200"
        }`}
      >
        {dailyWork.map((task, index) => (
          <div
            key={index}
            className={`rounded p-2 ${
              theme === "dark" ? "bg-amber-950" : "bg-amber-300"
            }`}
          >
            <div
              className={`flex items-center justify-between gap-1 rounded p-1 ${
                theme === "dark" ? "bg-amber-950" : "bg-amber-300"
              }`}
            >
              <div className="flex flex-col">
                <span
                  className={`${
                    theme === "dark" ? "text-amber-600" : "text-amber-800"
                  }`}
                >
                  {initialTime++}:00-{initialTime}:00
                </span>

                <input
                  value={task}
                  onChange={(e) => {
                    const updated = [...dailyWork];
                    updated[index] = e.target.value;
                    setDailyWork(updated);
                  }}
                  className={`ml-10 outline-0 border-0 text-2xl font-bold bg-transparent ${
                    theme === "dark" ? "text-white" : "text-gray-900"
                  }`}
                  placeholder="..."
                />
              </div>

              <button
                onClick={() => completedTask(index)}
                className="bg-emerald-600 rounded-md px-4 py-2 font-bold text-white"
              >
                Done
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyActivity;
