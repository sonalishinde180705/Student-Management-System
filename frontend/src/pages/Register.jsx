import {Link,useNavigate} from 'react-router-dom';
import { useState } from 'react';
import { UserPlus } from 'lucide-react';
import API from '../services/api';
import "./Register.css";


function Register(){
    const navigate=useNavigate();
    const [isSubmitting,setIsSubmitting]=useState(false);
    const [formData,setFormData]=useState({
        username:"",
        email:"",
        password:"",
        confirmPassword:""


    });
    const handleChange=(e)=>{
        setFormData({
            ...formData,[e.target.name]:
            e.target.value
        });
    }
    const handleRegister=async(e)=>{
       e.preventDefault();
       
       if(!formData.username.trim()||!formData.email.trim()||!formData.password){
        alert("please fill all fields");
        return;
       }
       if(formData.password!==formData.confirmPassword){
        alert("password do not match");
        return;
       }
       setIsSubmitting(true);
       try{
        await API.post("register/",{
            username:formData.username.trim(),
            email:formData.email.trim(),
            password:formData.password
        });
        alert("User registered successfully!");
        navigate("/");
       }catch(error){
        const responseData=error.response?.data;
        const validationMessage=responseData && typeof responseData==="object"
            ? Object.values(responseData).flat().join(" ")
            : "";
        const message=responseData?.error
            || responseData?.detail
            || validationMessage
            || (!error.response
                ? "Cannot reach the API. Check that Django is running and CORS allows this frontend origin."
                : `Registration failed (${error.response.status}). Please try again.`);
        console.error("Registration error:",responseData||error.message);
        alert(message);
       }finally{
        setIsSubmitting(false);
       }

    }
return(
       <div className='register-container'>
          <div className='register-card'>
               <div className='register-icon'>
                <UserPlus size={45}/>
              </div>
              <h1>Student Management System</h1>
              <h2>Register</h2>
              <form onSubmit={handleRegister}>
                <input type='text' name='username' placeholder='Full Name' value={formData.username} onChange={handleChange} required/>
                <input type='email' name='email' placeholder='Email' value={formData.email} onChange={handleChange} required/>
                <input type='password' name='password' placeholder='Password' value={formData.password} onChange={handleChange} required/>
                <input type='password' name='confirmPassword' placeholder='Confirm password' value={formData.confirmPassword} onChange={handleChange} required/>
                <button type='submit' disabled={isSubmitting}>
                    {isSubmitting ? "Registering..." : "Register"}
                </button>

              </form>
        
         
        
               <p className='login-link'>Already have an account?
               <Link to="/">Login</Link>
               </p>
           </div>
        </div>
    );
}
export default Register