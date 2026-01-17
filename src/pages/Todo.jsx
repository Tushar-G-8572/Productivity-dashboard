import React, { useState } from 'react'
import Button from '../components/Button'
import { toast } from "react-toastify";

const Todo = () => {
  const [text, setText] = useState('')
  const [textArea, setTextArea] = useState('')
  const [checkBox, setCheckBox] = useState(false)

  const localData = JSON.parse(localStorage.getItem('all-todo')) || []
  const [allTodo, setAllTodo] = useState(localData)

  const submitHandler = (e) => {
    e.preventDefault()
    const oldData = [...allTodo]
    oldData.push({ text, textArea, checkBox })
    setAllTodo(oldData)
    toast.success("Task added successfully!");
    localStorage.setItem('all-todo', JSON.stringify(oldData))
    setText('')
    setTextArea('')
    setCheckBox(false)
  }

  const deleteTodo = ({ text }) => {
    const index = allTodo.findIndex(todo => todo.text === text)
    const oldTodo = [...allTodo]
    oldTodo.splice(index, 1)
    setAllTodo(oldTodo)
    toast.success("Task Deleted successfully!");
    localStorage.setItem('all-todo', JSON.stringify(oldTodo))
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-gray-800 to-black p-6 text-white">
      
      {/* Header */}
      <div className="w-full mb-8 flex items-center justify-between">
        <h1 className="text-3xl md:text-4xl font-semibold">
          Your Personalised Task List
        </h1>
        <Button />
      </div>

      {/* Main Layout */}
      <div className="flex gap-6 h-[80vh]">
        
        {/* Left: Add Todo */}
        <div className="w-2/6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl">
          <form
            onSubmit={submitHandler}
            className="flex flex-col gap-4 h-full"
          >
            <h2 className="text-xl font-semibold mb-2">Add New Task</h2>

            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="p-3 rounded-lg bg-white text-black outline-none"
              type="text"
              placeholder="Enter task title"
            />

            <textarea
              value={textArea}
              onChange={(e) => setTextArea(e.target.value)}
              className="p-3 rounded-lg bg-white text-black outline-none resize-none h-40"
              placeholder="Enter task details"
            />

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={checkBox}
                onChange={() => setCheckBox(!checkBox)}
              />
              Mark as important
            </label>

            <button className="mt-auto py-3 rounded-lg bg-amber-400 text-black font-bold hover:bg-amber-500 transition active:scale-95">
              Add Task
            </button>
          </form>
        </div>

        {/* Right: Todo List */}
        <div className="w-4/6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl overflow-y-auto">
          <h2 className="text-xl font-semibold mb-4">Your Tasks</h2>

          {allTodo.length === 0 && (
            <p className="text-gray-300 text-sm text-center mt-20">
              No tasks yet. Add one to get started 🚀
            </p>
          )}

          <div className="flex flex-col gap-3">
            {allTodo.map((todo, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between bg-white rounded-xl p-4 shadow text-black"
              >
                <div>
                  <h3 className="text-lg font-semibold">
                    {todo.text}
                    {todo.checkBox && (
                      <span className="ml-2 text-xs px-2 py-1 rounded-full bg-red-200 text-red-800">
                        Important
                      </span>
                    )}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {todo.textArea}
                  </p>
                </div>

                <button
                  onClick={() => deleteTodo(todo)}
                  className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition"
                >
                  Completed
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Todo
