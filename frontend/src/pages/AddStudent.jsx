import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import API from "../services/api";
import "./AddStudent.css";

function AddStudent () {
    const navigate=useNavigate();
    const[student,setStudent]=useState({
        name:"",
        email:"",
        age:"",
        city:"",
        course:"",
        marks:"",
        is_active:true,

    });
    const handleChange=(e)=>{
        setStudent({
            ...student, //spread operator keeps the other existing feilds
           [e.target.name]:e.target.type==="checkbox" ? e.target.checked : e.target.value
        });
    };

    const handleSubmit=async(e)=>{
        e.preventDefault();
        
        const{name,email,age,city,course,marks}=student;
        if(!name.trim()|| !email.trim()||!age||!city.trim()||!course.trim()||!marks){
            alert("please fill all fields");
            return;
        }
        if(Number(age)<=0){
            alert("Age must be greater then 0");
            return;
        }
        if(Number(marks)<0||Number(marks)>100){
            alert("Marks must be between 0 and 100");
            return;
        }

        if(!localStorage.getItem("access")&&!localStorage.getItem("access_token")){
            alert("Please log in before adding a student.");
            navigate("/");
            return;
        }

        try{
            await API.post("students/",{
                ...student,
                age:Number(age),
                marks:Number(marks)
            });
            navigate("/students");
        }catch(error){
            const responseData=error.response?.data;
            console.error("Unable to add student:",responseData||error.message);
            let message;
            if(!error.response){
                message="Cannot reach the API. Check that Django is running and CORS allows this frontend origin.";
            }else if(error.response.status===401||error.response.status===403){
                message="Your session is missing or expired. Please log in again.";
                navigate("/");
            }else if(responseData&&typeof responseData==="object"){
                message=Object.entries(responseData)
                    .map(([field,errors])=>`${field}: ${Array.isArray(errors)?errors.join(", "):String(errors)}`)
                    .join("\n");
            }else{
                message=`Request failed (${error.response.status}). Please try again.`;
            }
            alert(`Unable to add student.\n${message}`);
        }
    };
  return (
    <div className="add-student-container">
        <div className="add-student-card">
            <div className="add-student-icon">
                <UserPlus size={40}/> </div>
                <h1>Add New Student</h1>
                <form onSubmit={handleSubmit}>
                    <input type="text" name="name" placeholder="Student name" value={student.name} onChange={handleChange} required/>
                    <input type="email" name="email" placeholder="Email" value={student.email} onChange={handleChange} required/>
                    <input type="number" name="age" placeholder="Age" min="1" value={student.age} onChange={handleChange} required/>
                    <input type="text" name="city" placeholder="City" value={student.city} onChange={handleChange} required/>
                    <input type="text" name="course" placeholder="Course" value={student.course} onChange={handleChange} required/>
                    <input type="number" name="marks" placeholder="Marks" value={student.marks} onChange={handleChange} min="0" max="100" required/>
                    <label className="student-active-toggle">
                        <input type="checkbox" name="is_active" checked={student.is_active} onChange={handleChange}/>
                        Active student
                    </label>
                    <button type="submit">Add Student</button>
                    <button type="button" className="back-button" onClick={()=>navigate("/dashboard")}>
                        Back to Dashboard
                    </button>
                </form>
        </div>
        
      
    </div>
  );
}

export default AddStudent
