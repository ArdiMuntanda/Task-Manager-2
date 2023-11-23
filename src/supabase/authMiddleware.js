import React, { useEffect, useState } from 'react'
import supabase from './supabase';
import { useNavigate } from 'react-router-dom';

function authMiddleware() {
    const navigate = useNavigate(); 
    const [user, setUser] = useState("");

    useEffect(() => {
        supabase.auth.getSession().then((response)=>{
            const email = response.data.session.user.email;
            setUser(email);
            if(user === null) { navigate("/auth"); }
        })
        .catch((error) => {
            console.log(error);
            navigate("/auth");
        });
    
        supabase.auth.onAuthStateChange((event,session) => {
            if(event === "SIGNED_OUT") {
                setUser(null); 
                navigate("/auth")
            } else if (event === "SIGNED_IN") {
                setUser(session.user.email); 
            }
        })

    },[]);

    return user
}

export default authMiddleware

