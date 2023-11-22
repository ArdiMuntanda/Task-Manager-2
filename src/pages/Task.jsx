import React, { useState } from 'react'
import CompleteButton from '../components/CompleteButton';
import { useNavigate } from 'react-router-dom';

function Task(props) {
    const [isOpen, setOpen] = useState(false);
    const navigate = useNavigate(); 

    function truncate(input, n) {
      if (input.length > n) {
         return input.substring(0, n) + '...';
      }
      return input;
   };

   function handleOpen() {
     setOpen(!isOpen);
   }
  
  return <>
    <div className={`flex items-center font-body justify-between border-solid border-2  rounded  py-2 px-4 ${props.task.is_completed ? "border-primary" : "border-gray-400 hover:border-gray-500 "} my-3`} >
        <div className='w-3/4'>
          <section className='flex items-center '>
            <CompleteButton state={props.task} callback={props.setCompleted} />
            <div >
              <h2 className='font-bold  cursor-pointer' onClick={handleOpen}>{props.task.title}</h2>
              <p className='text-sm cursor-pointer' onClick={handleOpen}>{isOpen ? props.task.description : truncate(props.task.description, 25)}</p>
            </div>
          </section>
        </div>

        <div className='flex itens-center justify-around'>
          <img className={`w-7 h-7 mx-2 opacity-50 hover:opacity-80 cursor-pointer`} src="/images/icons/edit.png" alt="edit icon"  onClick={() => navigate("/tasks/edit/"+props.task.id)} />

          <img src="/images/icons/delete.png" alt="delete bin" className='w-7 h-7 opacity-50 hover:opacity-80 cursor-pointer' onClick={()=>props.delete(props.task.id)} />
        </div>
    </div>
  </>
  
}

export default Task