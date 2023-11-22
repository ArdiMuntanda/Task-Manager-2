import React from 'react'
import Button from '../components/Button'
import authMiddleware from "../supabase/authMiddleware"

function Home() {
  const user = authMiddleware(); 
  
  return <>
    <div className='bg-black w-full h-full opacity-70 absolute z-20'></div>
    <div className='w-full h-full  absolute z-5 bg-cover bg-bottom' style={{ 
      backgroundImage: `url("/images/cover.jpg")` 
    }}></div>
    <section className='flex items-center justify-center h-full w-full '  >
        <div className=" mt-28 absolute top-20 z-40" >
            <h2 className=' font-bold font-title text-center text-4xl mt-10 text-white'>Welcome to the Task Manager</h2>
            <p className='text-center font-body text-white w-11/12 sm:w-5/12 mx-auto my-5'>A digital sanctuary where your daily chaos transforms into a well-orchestrated symphony of productivity. Take charge of your tasks, set priorities, and navigate through the demands of your day with unparalleled ease.</p>
            {user ? <div align="center" ><Button text="My Tasks " color="blue" to="/tasks" /></ div> 
            : 
            <div className="bg-red mx-auto m-5 flex items-center justify-center " >
                <Button text="Log in" color="blue" to="/auth/signin" />
                <Button text="Sign up" color="black" to="/auth/signup"  />
            </div>
            }
        </div>
    </section>
  </>
}

export default Home