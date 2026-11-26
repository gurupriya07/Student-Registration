
import { useEffect, useState } from "react";
import StudentForm from "./Components/StudentForm";
import StudentDetails from "./Components/StudentDetails";
import "./App.css";

function App() {
  const [students, setStudents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("students")) || [];
    } catch {
      return [];
    }
  });

  const [editingIndex, setEditingIndex] = useState(null);

  const [student, setStudent] = useState({
    name: "",
    regNo: "",
    email: "",
    phone: "",
    department: "",
    year: "",
    gender: ""
  });

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setStudent((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const duplicate = students.some(
      (s, index) =>
        s.regNo.toLowerCase() === student.regNo.toLowerCase() &&
        index !== editingIndex
    );

    if (duplicate) {
      alert("Register number already exists!");
      return;
    }

    if (editingIndex !== null) {
      setStudents((prev) =>
        prev.map((s, index) =>
          index === editingIndex ? { ...student } : s
        )
      );
      alert("Student details updated!");
      setEditingIndex(null);
    } else {
      setStudents((prev) => [...prev, { ...student }]);
      alert("Student registered successfully!");
    }

    setStudent({
      name: "",
      regNo: "",
      email: "",
      phone: "",
      department: "",
      year: "",
      gender: ""
    });
  };

  const handleEdit = (index) => {
    setStudent({ ...students[index] });
    setEditingIndex(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents((prev) => prev.filter((_, i) => i !== index));

      if (editingIndex === index) {
        setEditingIndex(null);
        setStudent({
          name: "",
          regNo: "",
          email: "",
          phone: "",
          department: "",
          year: "",
          gender: ""
        });
      }
    }
  };

  const handleCancel = () => {
    setEditingIndex(null);
    setStudent({
      name: "",
      regNo: "",
      email: "",
      phone: "",
      department: "",
      year: "",
      gender: ""
    });
  };

  const departments = new Set(
    students.map((s) => s.department)
  ).size;

  return (
    <div className="app">

      <nav className="navbar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <span>Student<span className="brand-highlight">Hub</span></span>
        </div>

        <div className="nav-label">
          STUDENT MANAGEMENT SYSTEM
        </div>

        <div className="nav-status">
          <span className="status-dot"></span>
          Online Portal
        </div>
      </nav>

      <main className="main-container">

        <section className="welcome-banner">
          <div>
            <span className="welcome-tag">WELCOME TO STUDENTHUB</span>
            <h1>Build Your Future<br />Starting Today.</h1>
            <p>
              Register students, manage academic information
              and keep all records organized in one place.
            </p>
          </div>

          <div className="banner-decoration">
            <div className="big-circle">S</div>
            <div className="small-circle">✦</div>
          </div>
        </section>

        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon purple">♧</div>
            <div>
              <p>Total Students</p>
              <h2>{students.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">▣</div>
            <div>
              <p>Departments</p>
              <h2>{departments}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">✓</div>
            <div>
              <p>Registrations</p>
              <h2>{students.length}</h2>
            </div>
          </div>

        </section>

        <section className="registration-section">

          <div className="section-heading">
            <div>
              <span className="section-tag">STUDENT DETAILS</span>
              <h2>
                {editingIndex !== null
                  ? "Update Student"
                  : "New Student Registration"}
              </h2>
              <p>Enter the required information below.</p>
            </div>
            <div className="form-number">01 / FORM</div>
          </div>

          <StudentForm
            student={student}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            editingIndex={editingIndex}
            handleCancel={handleCancel}
          />

        </section>

        <section className="students-section">
          <StudentDetails
            students={students}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
          />
        </section>

        <footer>
          <p>© 2026 StudentHub. Student Management Portal.</p>
        </footer>

      </main>
    </div>
  );
}

export default App;
