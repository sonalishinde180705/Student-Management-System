import {Link,useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { GraduationCap,Mail,Lock, User } from 'lucide-react';
import "./Login.css";
import API from '../services/api';
function Login ()  {
    const navigate=useNavigate();
    const[username ,setUsername]=useState("");
    const[password,setPassword]=useState("");

    const handleLogin=async(e)=>{
        e.preventDefault();
        try{
            const response=await API.post("login/",{
                username:username.trim(),
                password:password
            });
            //save JWT token is local storage
            localStorage.setItem("access",response.data.access);
            localStorage.setItem("refresh",response.data.refresh);

           alert("Login  successfully");

             navigate("/dashboard");
    
    
    }catch(error){
        const responseData=error.response?.data;
        const message=responseData?.error
            || responseData?.detail
            || (!error.response
                ? "Cannot reach the API. Check that Django is running and CORS allows this frontend origin."
                : error.response.status===401
                    ? "Invalid username/email or password. Passwords are case-sensitive."
                    : `Login failed (${error.response.status}). Please try again.`);
        console.error("Login error:",responseData||error.message);
        alert(message);
    }
    
};
  return (
    <div className='login-container'>
        <div className='login-card'>
            <div className='login-icon'>
                <GraduationCap size={40}/></div>
          
          
       <h1>Student Management System</h1>
       <h2>Login</h2>
       <form onSubmit={handleLogin}>

        <div className='input-group'>
            <User size={18}/>
            <input type="text" placeholder="Username "
            value={username}
            onChange={(e)=>setUsername(e.target.value)} required/>
        </div>
        <div className='input-group'>
            <Lock size={18}/>
            <input type='password' placeholder='password' 
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required/>
        </div>
        <button type="submit">Login</button>
       </form>

       <p>Don't have an account?
        <Link to="/register">Register</Link>
       </p>
        </div>
    </div>
  );
}

export default Login
