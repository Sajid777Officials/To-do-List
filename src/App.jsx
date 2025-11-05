"use client"
import React, { useState, useEffect } from 'react'

const page = () => {
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [mainTask, setMainTask] = useState([])

  useEffect(() => {
    const tasksFromStorage = localStorage.getItem("tasks")
    if (tasksFromStorage) {
      setMainTask(JSON.parse(tasksFromStorage))
    }
  }, []) 

  useEffect(() => {
    if (mainTask.length === 0 && localStorage.getItem("tasks")) {
        localStorage.removeItem("tasks")
    } else if (mainTask.length > 0) {
        localStorage.setItem("tasks", JSON.stringify(mainTask))
    }
  }, [mainTask]) 

  const submitHandler = (e) => {
    e.preventDefault() 
    
    if (!title.trim() || !desc.trim()) {
        alert("Title এবং Description খালি রাখা যাবে না।");
        return; 
    }

    const newTask = { 
        id: Date.now(), 
        title, 
        desc, 
        completed: false 
    }

    setMainTask([...mainTask, newTask]) 
    setTitle("")
    setDesc("")
  }

  const deleteHandler = (id) => { 
    const filteredTasks = mainTask.filter((task) => task.id !== id)
    setMainTask(filteredTasks)
  }

  const completeHandler = (id) => { 
    setMainTask(prevTasks => 
        prevTasks.map((task) => {
            if (task.id === id) {
                return { ...task, completed: !task.completed }
            }
            return task
        })
    )
  }

  let renderTask = <h2 className='text-center'>No Task Available</h2>

  if (mainTask.length > 0) {
    renderTask = mainTask.map((t) => { 
      return (
        <li key={t.id} className='flex items-center justify-between mb-5'> 
          <div className='flex items-center justify-start w-2/3 space-x-4'>
            <input 
              type="checkbox" 
              checked={t.completed}
              onChange={() => completeHandler(t.id)} 
              className='w-5 h-5 cursor-pointer'
            />
            <h5 className={`text-2xl font-semibold ${t.completed ? 'line-through text-gray-400' : ''}`}>
              {t.title}
            </h5>
            <h6 className={`text-lg font-medium ${t.completed ? 'line-through text-gray-400' : ''}`}>
              {t.desc}
            </h6>
          </div>
          <button
            onClick={() => {
              deleteHandler(t.id) 
            }}
            className='bg-red-500 text-white px-4 py-2 rounded font-bold hover:bg-red-600'>
            Delete
          </button>
        </li>
      )
    })
  }

  return (
    <>
      <h1 className='bg-black text-white p-5 text-5xl font-bold text-center'>
        Sajid&apos;s Todo list
      </h1>
      <form onSubmit={submitHandler}>
        <input
          type='text'
          className='text-2xl border-zinc-800 border-2 m-5 px-4 py-2'
          placeholder="Enter Title here"
          value={title} 
          onChange={(e) => { 
            setTitle(e.target.value)
          }}
        />
        <input
          type='text'
          className='text-2xl border-zinc-800 border-2 m-5 px-4 py-2'
          placeholder="Enter Description here"
          value={desc} 
          onChange={(e) => {
            setDesc(e.target.value)
          }}
        />
        <button className='bg-black text-white px-4 py-3 text-2xl font-bold rounded m-3.5'>
          Add Task
        </button>
      </form>
      <hr />
      <div className="p-8 bg-slate-200">
        <ul>
          {renderTask}
        </ul>
      </div>
    </>
  )
}

export default page;