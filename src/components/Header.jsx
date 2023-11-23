import React, { useEffect, useState } from 'react'
import Button from './Button'
import { Link, useNavigate } from 'react-router-dom'
import supabase from '../supabase/supabase';

function Header() {
    const navigate = useNavigate(); 
    const  [user,setUser] = useState(null);
    const [isUserMenuOpen, setUserMenu] = useState(false);
    
    useEffect(() => {
      supabase.auth.getSession().then((response)=>{
        let data = response.data.session.user.email;
        setUser(data);
      }).catch((error) => {
        console.log(error);
      });

      supabase.auth.onAuthStateChange((event,session) => {
        if(event === "SIGNED_OUT") {
          setUser(null);
        } else if (event === "SIGNED_IN") {
          setUser(session.user.email); 
        }
      })

    },[]);

    async function handleSignout () {
      const {data, error} = await supabase.auth.signOut(); 
    }

  return (
    <header className='width-full flex items-center justify-between my-3 px-6 font-body' >
        <h2 className='font-bold text-lg px-3 text-primary font-title cursor-pointer' onClick={() =>{navigate('/')}}>TASK MANAGER</h2>
        {user !== null ? <div className='font-bold mx-8 cursor-pointer' onClick={() => setUserMenu(!isUserMenuOpen)} >
          {user}
          {isUserMenuOpen 
          ? <nav className='shadow-md z-50 bg-white shadow-black rounded overflow-hidden absolute right-8 top-16 w-5/6  sm:w-1/3 '>
              <img src="/images/icons/close.png" alt="closing icon" className='absolute right-3 top-3 h-4 opacity-50 hover:opacity-80 cursor-pointer' onClick={()=> setUserMenu(false) }/>
            <header className='grid place-items-center'>
              <img className='h-24 mt-4 opacity-80' src="/images/icons/user.png" alt="user icon" />
              <h3 className='text-center my-3 font-normal text-sm'>{user}</h3>
            </header>
            <div className='font-medium w-full py-2 border-solid  border-gray-300 hover:border-gray-600 border-y border-l-none text-gray-500 hover:text-gray-800 hover:shadow-md' align="center"><Link to="/tasks" className=''>My Tasks</Link></div>
            <div align="center" className=' w-full border-solid border-gray-300 hover:border-gray-600 border-y py-2  font-medium text-gray-500 hover:text-gray-800 hover:shadow-md' onClick={handleSignout}>Signout</div> 

          </nav>
          : null}
          </div>
           : <div>
            <Button text="Sign up" color="black" to="/auth/signup" />
            <Button text="Log In" color="blue" to="/auth/signin" />
        </div>
        }
        
    </header>
  )
}

export default Header