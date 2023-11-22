import React from 'react';
import { useState } from 'react';
import supabase from '../supabase/supabase';
import { useNavigate } from 'react-router-dom';

function Auth() {
    const [isSigningin, setIsigning] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isOnFocus, setIsOnFocus] = useState("");
    const [error, setError] = useState("")
    const navigate = useNavigate(); 

    function handleEmailChange(event) {
        const newValue = event.target.value;
        setEmail(newValue)
    }

    function handlePassChange(event) {
        const newValue = event.target.value;
        setPassword(newValue);
    }

    async function handleAuth() {
        // if isSigningin is true use the supabase signin function
        if(isSigningin) {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email,
                password: password,
                options: {
                    redirectTo: 'http://localhost:3000/'
                }
            })
            // console.log(data);
            // console.log(error);
            if(data.user !== null && data.session !== null) {
                navigate("/tasks");
            } else {
                setError(error.message); 
            }

        } else {
            // else use use the supqbase sign up function
            const { data, error } = await supabase.auth.signUp({
                email: email,
                password: password,
                options: {
                    redirectTo: 'http://localhost:3000/'
                }
            })
            if(error === null) {
                setIsigning(true);
            } else {
                setError(error.message)
            }
            // console.log(data);
            // console.log(error);
        }
    }

  return <>
    <section className='w-full h-full bg-black absolute opacity-80 grid place-items-center top-0 font-body'>
        <div className="bg-white z-100 opacity-100 rounded shadow-x p-8 min-w-fit w-1/2 mx-auto mb-10">
            <h2 className='font-bold font-title text-xl my-3'>{isSigningin ? "Sign in" : "Sign up"}</h2>

            <p>Get access to your top notch task manager.</p>
            
            <div className={`w-11/12 border-b-2  ${isOnFocus === "email" ? "border-primary" : "border-gray-500 "}  my-4`} >
                <input type="text" onFocus={(event)=>setIsOnFocus(event.target.name)} className='w-full letter-20 focus:outline-none ' name="email" onChange={handleEmailChange} value={email} placeholder='Enter your email adresse'/><br />
            </div>

            <div className={`w-11/12 border-b-2 ${isOnFocus === "password" ? "border-primary" : "border-gray-500 "} mb-4`}>
                <input type="password" onFocus={(event)=>setIsOnFocus(event.target.name)} className='w-full letter-20 :focus outline-none' name="password" onChange={handlePassChange} value={password} placeholder='Enter your password'/><br />
            </div>

            {isSigningin ? <p>I dont have an account.<strong onClick={()=>{setIsigning(!isSigningin)}} className='cursor-pointer text-primary'>Signup</strong></p> : null}
            
            <button onClick={handleAuth} className='bg-primary text-white rounded py-1 px-5 my-4 cursor-pointer hover:opacity-80'>{isSigningin ? "Sign in" : "Sign up"}</button>
            {error !== "" ? <p className='text-primary'>{error}</p> : null}
        </div>
    </section>
    </>
}

export default Auth