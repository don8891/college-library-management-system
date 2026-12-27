
import { useEffect, useState } from "react";
import API from "../services/api";

function Issues() {

  const [books, setBooks] = useState([]);
  const [students, setStudents] = useState([]);
  const [issues, setIssues] = useState([]);

  const [bookId, setBookId] = useState("");
  const [studentId, setStudentId] = useState("");
  const [dueDate, setDueDate] = useState("");

  // Fetch books, students and issue records
  const fetchData = async () => {
    try {
      const bookResponse = await API.get("/books");
      const studentResponse = await API.get("/students");
      const issueResponse = await API.get("/issues");

      setBooks(bookResponse.data.books);
      setStudents(studentResponse.data.students);
      setIssues(issueResponse.data.issues);

    } catch (error) {
      console.log(error);
      alert("Failed to load data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Assign book to student
  const handleIssue = async (e) => {
    e.preventDefault();

    try {
      await API.post("/issues", {
        bookId,
        studentId,
        dueDate
      });

      alert("Book assigned successfully!");

      // Clear form
      setBookId("");
      setStudentId("");
      setDueDate("");

      // Refresh data
      fetchData();

    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.message ||
        "Failed to assign book"
      );
    }
  };

  // Return book
  const handleReturn = async (issueId) => {

    const confirmReturn = window.confirm(
      "Are you sure you want to return this book?"
    );

    if (!confirmReturn) return;

    try {
      await API.put(`/issues/return/${issueId}`);

      alert("Book returned successfully!");

      // Refresh issue records and book details
      fetchData();

    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.message ||
        "Failed to return book"
      );
    }
  };

  return (
    <div>

      <h1>Book Assignment and Return</h1>

      {/* Book Assignment Form */}

      <h2>Assign a Book</h2>

      <form onSubmit={handleIssue} className="book-form">

        <label>Select Student</label>

        <select
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          required
        >
          <option value="">Choose Student</option>

          {students.map((student) => (
            <option key={student._id} value={student._id}>
              {student.name} - {student.registerNumber}
            </option>
          ))}

        </select>

        <label>Select Book</label>

        <select
          value={bookId}
          onChange={(e) => setBookId(e.target.value)}
          required
        >
          <option value="">Choose Book</option>

          {books
            .filter((book) => book.availableCopies > 0)
            .map((book) => (
              <option key={book._id} value={book._id}>
                {book.title} - Available: {book.availableCopies}
              </option>
            ))}

        </select>

        <label>Due Date</label>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          min={new Date().toLocaleDateString("en-CA")}
          required
        />

        <button type="submit">
          Assign Book
        </button>

      </form>

      {/* Issue Records Table */}

      <h2>Issue Records</h2>

      <table>

        <thead>
          <tr>
            <th>Student</th>
            <th>Book</th>
            <th>Issue Date</th>
            <th>Due Date</th>
            <th>Return Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {issues.length > 0 ? (

            issues.map((issue) => (

              <tr key={issue._id}>

                <td>
                  {issue.student?.name || "Student unavailable"}
                </td>

                <td>
                  {issue.book?.title || "Book unavailable"}
                </td>

                <td>
                  {new Date(issue.issueDate).toLocaleDateString()}
                </td>

                <td>
                  {new Date(issue.dueDate).toLocaleDateString()}
                </td>

                <td>
                  {issue.returnDate
                    ? new Date(issue.returnDate).toLocaleDateString()
                    : "-"}
                </td>

                <td>{issue.status}</td>

                <td>

                  {issue.status === "Issued" ? (

                    <button
                      onClick={() => handleReturn(issue._id)}
                    >
                      Return Book
                    </button>

                  ) : (

                    <span>Returned</span>

                  )}

                </td>

              </tr>

            ))

          ) : (

            <tr>
              <td colSpan="7">No issue records found</td>
            </tr>

          )}

        </tbody>

      </table>

    </div>
  );
}

export default Issues;
