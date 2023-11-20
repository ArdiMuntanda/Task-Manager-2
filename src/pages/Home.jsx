import React from 'react'
import Button from '../components/Button'
import authMiddleware from "../supabase/authMiddleware"

function Home() {
  const user = authMiddleware(); 
  return (
    <section className='flex items-center justify-center h-fit w-full'>
        <div className=" mt-28 ">
            <h2 className=' font-bold text-center text-3xl mt-10'>Welcome to the Task Manager</h2>
            <p className='text-center w-5/12 mx-auto my-5'>a digital sanctuary where your daily chaos transforms into a well-orchestrated symphony of productivity. Take charge of your tasks, set priorities, and navigate through the demands of your day with unparalleled ease.</p>
            {user ? <div align="center" ><Button text="My Tasks " color="blue" to="/tasks" /></ div> 
            : 
            <div className="bg-red mx-auto m-5 flex items-center justify-center " >
                <Button text="Login" color="blue" to="/auth/signin" />
                <Button text="Signup" color="black" to="/auth/signup"  />
            </div>
            }
        </div>
    </section>
  )
}

export default Home