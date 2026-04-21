import { useEffect, useState } from "react";
import API from "../api";

function StudentList({ setSelected }) {
  const [students, setStudents] = useState([]);

  const fetchData = async () => {
    const res = await API.get("students/");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteStudent = async (id) => {
    await API.delete(`students/${id}/`);
    fetchData();
  };

  return (
    <div>
      <h2>Student List</h2>
      {students.map((s) => (
        <div key={s.id}>
          <p>{s.name} - {s.course}</p>
          <button onClick={() => setSelected(s)}>Edit</button>
          <button onClick={() => deleteStudent(s.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default StudentList;