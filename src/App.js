import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:8080/students";

  // Fetch students
  const getStudents = async () => {
    const res = await axios.get(API);
    setStudents(res.data);
  };

  useEffect(() => {
    getStudents();
  }, []);

  // Add or Update student
  const saveStudent = async () => {
    if (!name || !email || !course) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      await axios.put(`${API}/${editId}`, {
        name,
        email,
        course,
      });
    } else {
      await axios.post(API, {
        name,
        email,
        course,
      });
    }

    setName("");
    setEmail("");
    setCourse("");
    setEditId(null);

    getStudents();
  };

  // Delete student
  const deleteStudent = async (id) => {
    await axios.delete(`${API}/${id}`);
    getStudents();
  };

  // Edit student
  const editStudent = (student) => {
    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);
    setEditId(student.id);
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Student Management System</h2>

      <div className="card p-4 mb-4 shadow">
        <h4>{editId ? "Update Student" : "Add Student"}</h4>

        <div className="row g-2 mt-2">
          <div className="col">
            <input
              className="form-control"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="col">
            <input
              className="form-control"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="col">
            <input
              className="form-control"
              placeholder="Course"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            />
          </div>

          <div className="col">
            <button
              className={`btn ${
                editId ? "btn-warning" : "btn-primary"
              } w-100`}
              onClick={saveStudent}
            >
              {editId ? "Update Student" : "Add Student"}
            </button>
          </div>
        </div>
      </div>

      <div className="card p-4 shadow">
        <h4>Student List</h4>

        <table className="table table-striped mt-3">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => editStudent(student)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteStudent(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;