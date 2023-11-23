import { useState } from 'react'
import './App.css'
import { Routes,Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Auth from './pages/Auth'
import TaskList from './pages/TaskList'
import TaskForm from './pages/TaskForm'
import Task from './pages/Task'

function App() {

  return (
    <>
      <div className='overflow-y-none'>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/auth/signin" element={<Auth />} />
          <Route path="/auth/signup" element={<Auth />} />
          <Route path="/tasks" element={<TaskList />} />
          <Route path="/tasks/new" element={<TaskForm />} />
          <Route path="/tasks/edit/:id" element={<TaskForm />} />
          <Route path="/tasks/:taskId" element={<Task />} />
        </Routes>
      </div>
      
    </>
  )
}

export default App
