import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Pencil, Trash2, UserPlus } from "lucide-react";
import API from "../services/api";
import "./Students.css";

function Students() {
    const navigate = useNavigate();
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await API.get("students/");
                setStudents(response.data);
            } catch (requestError) {
                console.error("Unable to load students:", requestError);
                setError("Unable to load students. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, []);

    const handleDelete = async (studentId) => {
        if (!window.confirm("Are you sure you want to delete this student?")) {
            return;
        }

        try {
            await API.delete(`students/${studentId}/deletestudent/`);
            setStudents((currentStudents) =>
                currentStudents.filter((student) => student.id !== studentId)
            );
        } catch (requestError) {
            console.error("Unable to delete student:", requestError);
            setError("Unable to delete student. Please try again.");
        }
    };

    if (loading) {
        return <p className="students-state">Loading students...</p>;
    }

    if (error) {
        return <p className="students-state" role="alert">{error}</p>;
    }

    return (
        <div className="students-container">
            <div className="students-header">
                <h1>Student Records</h1>
                <button onClick={() => navigate("/add-student")}>
                    <UserPlus size={18} />
                    Add Student
                </button>
            </div>
            <div className="student-table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>City</th>
                            <th>Course</th>
                            <th>Marks</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.length > 0 ? (
                            students.map((student) => (
                                <tr key={student.id}>
                                    <td>{student.id}</td>
                                    <td>{student.name}</td>
                                    <td>{student.email}</td>
                                    <td>{student.age}</td>
                                    <td>{student.city}</td>
                                    <td>{student.course}</td>
                                    <td>{student.marks}</td>
                                    <td>{student.is_active ? "Active" : "Inactive"}</td>
                                    <td className="action-buttons">
                                        <button
                                            className="edit-btn"
                                            aria-label={`Edit ${student.name}`}
                                            onClick={() =>
                                                navigate(`/edit-student/${student.id}`)
                                            }
                                        >
                                            <Pencil size={16} />
                                        </button>
                                        <button
                                            className="delete-btn"
                                            aria-label={`Delete ${student.name}`}
                                            onClick={() => handleDelete(student.id)}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="9" className="empty-message">
                                    No students found. Please add a student.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <button className="back-btn" onClick={() => navigate("/dashboard")}>
                <ArrowLeft size={18} />
                Back to Dashboard
            </button>
        </div>
    );
}

export default Students;
