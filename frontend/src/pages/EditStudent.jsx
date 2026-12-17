import { useState,useEffect } from "react";
import { useNavigate,useParams } from "react-router-dom";
import { Pencil } from "lucide-react";
import API from "../services/api";
import "./EditStudent.css";

function EditStudent () {
    const {id}=useParams();
    const navigate=useNavigate();
    
    const[student,setStudent]=useState({
        name:"",
        email:"",
        age:"",
        city:"",
        course:"",
        marks:"",
        is_active:true
    });

    useEffect(()=>{
        const fetchStudent=async()=>{
            try{
                const response=await API.get(`students/${id}/`);
                setStudent({
                    name:response.data.name,
                    email:response.data.email,
                    age:String(response.data.age),
                    city:response.data.city,
                    course:response.data.course,
                    marks:String(response.data.marks),
                    is_active:response.data.is_active
                });

            }catch(error){
                console.error(error);
                if(error.response?.status===401||error.response?.status===403){
                    alert("Your session expired. Please log in again.");
                    navigate("/");
                    return;
                }
                alert("unable to fetch student data");
            }
        };
        fetchStudent();
    },[id]);
    
    
    const handleChange=(e)=>{
        setStudent((currentStudent)=>({
            ...currentStudent,
            [e.target.name]:e.target.type==="checkbox" ? e.target.checked : e.target.value
        }));
    };




    const handleSubmit=async(e)=>{
        e.preventDefault();
        const {name,email,age ,city,course,marks}=student;

        if(!name.trim()||!email.trim()||!age||!city.trim()||!course.trim()||!marks){
            alert("plese fill all field");
            return;
        }
        if(Number(age)<=0){
            alert("age must be greater than 0");
            return;
        }
        if(Number(marks)>100){
            alert("mark must be between 0 and 100");
            return ;


        }

        
        try{
            await API.put(`students/${id}/updatestudent/`,{
                ...student,
                age:Number(student.age),
                marks:Number(student.marks)
            });
            navigate("/students");
        }catch(error){
            console.error(error.response?.data||error.message);
            if(error.response?.status===401||error.response?.status===403){
                alert("Your session expired. Please log in again.");
                navigate("/");
                return;
            }
            alert("Unable to update student. Please try again.");
        }
    }
  return (
    <div className="edit-student-container">

        <div className="edit-student-card">
            <div className="edit-icon">
                <Pencil size={40}/>
            </div>
            <h1>Edit Student</h1>
            <p>Student ID:{id}</p>
            <form onSubmit={handleSubmit}>
                
                <input type="text" name="name" placeholder="name" value={student.name} onChange={handleChange}/>
                <input type="email" name="email" placeholder="email" value={student.email} onChange={handleChange} />
                <input type="number" name="age" placeholder="age" value={student.age} onChange={handleChange} min='1' required/>
                <input type="text" name="city" placeholder="city" value={student.city} onChange={handleChange} />
                <input type="text" name="course" placeholder="course" value={student.course}  onChange={handleChange}/>
                <input type="number" name="marks" placeholder="Marks" value={student.marks} onChange={handleChange} min='0' max="100" required/>
                <label className="student-active-toggle">
                    <input type="checkbox" name="is_active" checked={student.is_active} onChange={handleChange}/>
                    Active student
                </label>
                <button type="submit">Update student</button>
                <button type="button" className="cancel-btn" onClick={()=>navigate("/students")}>Cancel</button>
           </form>
            

        </div>
      
    </div>
  );
}

export default EditStudent
