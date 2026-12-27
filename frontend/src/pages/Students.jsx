
import { useEffect, useState } from "react";
import API from "../services/api";

function Students() {
  const [students, setStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    registerNumber: "",
    department: "",
    email: "",
    phone: ""
  });

  // Get all students
  const fetchStudents = async () => {
    try {
      const response = await API.get("/students");
      setStudents(response.data.students);
    } catch (error) {
      console.log(error);
      alert("Failed to load students");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Clear form
  const resetForm = () => {
    setFormData({
      name: "",
      registerNumber: "",
      department: "",
      email: "",
      phone: ""
    });

    setEditId(null);
    setShowForm(false);
  };

  // Add or update student
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await API.put(`/students/${editId}`, formData);
        alert("Student updated successfully");
      } else {
        await API.post("/students", formData);
        alert("Student added successfully");
      }

      resetForm();
      fetchStudents();

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Operation failed");
    }
  };

  // Load student details for editing
  const handleEdit = (student) => {
    setEditId(student._id);

    setFormData({
      name: student.name,
      registerNumber: student.registerNumber,
      department: student.department,
      email: student.email,
      phone: student.phone
    });

    setShowForm(true);
  };

  // Delete student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/students/${id}`);
      alert("Student deleted successfully");
      fetchStudents();

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to delete student");
    }
  };

  return (
    <div>
      <h1>Student Management</h1>

      <button onClick={() => {
        if (showForm) {
          resetForm();
        } else {
          setEditId(null);
          setShowForm(true);
        }
      }}>
        {showForm ? "Cancel" : "Add New Student"}
      </button>

      {/* Student Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="book-form">

          <h2>{editId ? "Edit Student" : "Add New Student"}</h2>

          <input
            type="text"
            name="name"
            placeholder="Student Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="registerNumber"
            placeholder="Register Number"
            value={formData.registerNumber}
            onChange={handleChange}
            required
            disabled={Boolean(editId)}
          />

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={formData.department}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            pattern="[6-9][0-9]{9}"
            title="Enter a valid 10-digit Indian mobile number"
            required
          />

          <button type="submit">
            {editId ? "Update Student" : "Save Student"}
          </button>

          <button type="button" onClick={resetForm}>
            Cancel
          </button>

        </form>
      )}

      {/* Students Table */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Register Number</th>
            <th>Department</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.length > 0 ? (
            students.map((student) => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.registerNumber}</td>
                <td>{student.department}</td>
                <td>{student.email}</td>
                <td>{student.phone}</td>

                <td>
                  <button onClick={() => handleEdit(student)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(student._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No students found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Students;
