import React, { useEffect, useState } from 'react'
import supabase from '../supabase/supabase';
import Button from '../components/Button';
import Task from './Task';
import authMiddleware from '../supabase/authMiddleware';

function TaskList() {
    const [tasks,setTasks] = useState([]);
    const user = authMiddleware(); 
    // console.log(user); 

    useEffect(()=>{
        fetchTasks()
    },[]);

    async function fetchTasks() {
        let {data,error} = await supabase.from('tasks').select().order('created_at', { ascending: false });
        // console.log(data);
        // console.log(error)
        if(data !== null) {
            setTasks(data);
        }
    }

    async function setCompleted(id) {
        // set it into the database
        const {data,error} = await supabase.from("tasks").update({is_completed: true}).eq("id", id).select(); 
        //set it into the the state 
        if(error === null) {
            setTasks((old) => {
                const newValue = old.map((obj) => {
                    if(obj.id === id) {
                        obj={
                            ... obj, 
                            is_completed: true,
                        }
                    }
                    return obj
                });
                
                return newValue; 
            })
        }
    }

    async function deleteTask(id) {
        // Delete the task in the database
        const {data, error} = await supabase.from('tasks').delete().eq("id", id);
        // console.log(data);
        // console.log(error);
        // Delete the task in the state 
        if(error === null) {
            setTasks((old) => {
                let newState = [];
                old.map((obj) => {
                    if(id !== obj.id) {
                        newState.push(obj)
                    }
                });
                // console.log(newState);
                return newState;
            })
        }
    }


  return <>
    <section className='w-11/12 sm:w-2/3  mx-auto mt-10'>
        <header className='flex items-center justify-between'>
            <h2 className='font-bold font-title text-xl'>My Tasks</h2>    
            <Button text='+ New Task' to="/tasks/new" color="blue" />
        </header>
        <section className='mt-5 overflow-auto'>
            {tasks.map((task) => {
                return <Task  key={task.id} task={task} setCompleted={setCompleted} delete={deleteTask} />
                
            })}
        </section>

    </section>

  </>
}

export default TaskList