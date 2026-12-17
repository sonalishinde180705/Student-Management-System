import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users,BookOpen,GraduationCap,LogOut,UserPlus } from "lucide-react";
import API from "../services/api";
import "./Dashboard.css";

function Dashboard(){
    const navigate=useNavigate();
    const [students,setStudents]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");

    useEffect(()=>{
        const fetchStudents=async()=>{
            try{
                const response=await API.get("students/");
                setStudents(response.data);
            }catch(requestError){
                console.error("Unable to load dashboard statistics:",requestError);
                setError("Unable to load student statistics.");
            }finally{
                setLoading(false);
            }
        };
        fetchStudents();
    },[]);

    const activeCount=students.filter((student)=>student.is_active).length;
    const courseCount=new Set(
        students.map((student)=>student.course.trim().toLowerCase()).filter(Boolean)
    ).size;
    const getCount=(count)=>loading ? "…" : error ? "—" : count;

    const handleLogout=()=>{
        navigate("/");

    };

    return(
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Student Portal</h1>
                <button onClick={handleLogout}>
                    <LogOut size={18}/>
                    Logout
                </button>
            </header>
            <main className="dashboard-content">
                <h1>Dashboard</h1>
                 <h2>Welcome to Student Management System</h2>
                 {error && <p className="dashboard-error" role="alert">{error}</p>}
                 <div className="dashboard-cards">
                    <div className="dashboard-card">
                        <Users size={35}/>

                        <p>Total Students</p>
                        <h2>{getCount(students.length)}</h2>
                    </div>
                    <div className="dashboard-card">
                        <GraduationCap size={35}/>
                        <p>Active Students</p>
                        <h2>{getCount(activeCount)}</h2>
                    </div>
                    <div className="dashboard-card">
                        <BookOpen size={35}/>
                        <p>Courses</p>
                        <h2>{getCount(courseCount)}</h2>

                    </div>

                 </div>
                 <div className="dashboard-actions">
                    <button onClick={()=>navigate("/add-student")}>
                        <UserPlus size={18}/> Add Student
                    </button>
                    <button onClick={()=>navigate("/students")}>
                        <Users size={18}/>
                        View Students
                    </button>
                 </div>
            </main>

           
            

        </div>
    )
}
export default Dashboard;