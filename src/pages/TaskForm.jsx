import React, { useEffect, useState } from 'react';
import supabase from '../supabase/supabase';
import { useNavigate, useParams } from 'react-router-dom';
import authMiddleware from "../supabase/authMiddleware"


function TaskForm() {
    const [title, setTitle] = useState(""); 
    const [description, setDescription] = useState(""); 
    const [isNewTask, setIsNewTask] = useState(true);
    const [error, sertError] = useState("");
    const {id} = useParams(); 
    const navigate = useNavigate();
    const user = authMiddleware(); 
    
    useEffect(()=>{
      if(id) {
        setIsNewTask(false);
          // fetch the task info 
          supabase.from('tasks').select().eq('id',id).then((response) =>{
            if(response.data.length > 0) {
              // set title and description to the fetched value
              setEditForm(response.data[0].title, response.data[0].description);
            }
          }).catch((error) => {
            console.log(error); 
          }) 
      }
    }, [])

    function setEditForm(title,description, ) {
      setTitle(title);
      setDescription(description);
    }

    async function handleFormSubmit() {
      if(isNewTask) {
        const {error} = await supabase
        .from('tasks')
        .insert({ 
            title: title,
            description: description,
            is_completed: false, 
         });
        //  console.log(error.message);
         if(error === null) {
            navigate('/tasks')
         } else {
          sertError(error.message);
         }
      } else {
        const {error} = await supabase.from('tasks').update({title: title,
          description: description}).eq("id", id);
          // console.log(error); 
          if(error === null) {
            navigate('/tasks')
         } else {
            setError(error.message)
         }
      }
    }

  return <>
    <section className='w-11/12 sm:w-2/3 mx-auto mt-8 p-4'>

        <h2 className='font-bold text-xl mb-4 font-title'>{isNewTask ? "New Task" : "Edit Task"}</h2>

        <label  className='text-sm'>Title</label><br />
        <input type="text" className=':focus outline-none text-lg' placeholder="Create a Title " onChange={(e)=>{const newtitle = e.target.value; setTitle(newtitle); }} value={title} /><br /><br />
        
        <label className='text-sm'>Description</label><br />
        <textarea cols={25} rows={4} placeholder='Describe the task' name="description" className='w-full  :focus outline-none text-lg' onChange={(e)=>{const newDescrpt = e.target.value; setDescription(newDescrpt); }} value={description} > </textarea><br /><br />
        
        <button onClick={handleFormSubmit} className='bg-blue-700 hover:opacity-80 text-white rounded py-1 px-5 my-4 cursor-pointer'>Save</button>
        
        {error !== "" ? <p className='py-2 text-blue-700  text-md'>{error}</p> : null }

    </section>
  </>
  
}

export default TaskForm