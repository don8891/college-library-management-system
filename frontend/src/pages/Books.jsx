
import { useEffect, useState } from "react";
import API from "../services/api";

function Books() {
  const [books, setBooks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    isbn: "",
    category: "",
    totalCopies: ""
  });

  // Get all books
  const fetchBooks = async () => {
    try {
      const response = await API.get("/books");
      setBooks(response.data.books);
    } catch (error) {
      console.log(error);
      alert("Failed to load books");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Clear form
  const resetForm = () => {
    setFormData({
      title: "",
      author: "",
      isbn: "",
      category: "",
      totalCopies: ""
    });

    setEditId(null);
    setShowForm(false);
  };

  // Add or update book
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const bookData = {
        ...formData,
        totalCopies: Number(formData.totalCopies)
      };

      if (editId) {
        // Update existing book
        await API.put(`/books/${editId}`, bookData);
        alert("Book updated successfully");
      } else {
        // Add new book
        await API.post("/books", bookData);
        alert("Book added successfully");
      }

      resetForm();
      fetchBooks();

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Operation failed");
    }
  };

  // Load book details into form
  const handleEdit = (book) => {
    setEditId(book._id);

    setFormData({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      category: book.category,
      totalCopies: book.totalCopies
    });

    setShowForm(true);
  };

  // Delete book
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/books/${id}`);

      alert("Book deleted successfully");
      fetchBooks();

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to delete book");
    }
  };

  return (
    <div>
      <h1>Book Management</h1>

      <button onClick={() => {
        if (showForm) {
          resetForm();
        } else {
          setEditId(null);
          setShowForm(true);
        }
      }}>
        {showForm ? "Cancel" : "Add New Book"}
      </button>

      {/* Add / Edit Book Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="book-form">

          <h2>{editId ? "Edit Book" : "Add New Book"}</h2>

          <input
            type="text"
            name="title"
            placeholder="Book Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="author"
            placeholder="Author"
            value={formData.author}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="isbn"
            placeholder="ISBN"
            value={formData.isbn}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="totalCopies"
            placeholder="Total Copies"
            value={formData.totalCopies}
            onChange={handleChange}
            min="1"
            required
          />

          <button type="submit">
            {editId ? "Update Book" : "Save Book"}
          </button>

          <button type="button" onClick={resetForm}>
            Cancel
          </button>

        </form>
      )}

      {/* Books Table */}
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>ISBN</th>
            <th>Category</th>
            <th>Total Copies</th>
            <th>Available Copies</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {books.length > 0 ? (
            books.map((book) => (
              <tr key={book._id}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.isbn}</td>
                <td>{book.category}</td>
                <td>{book.totalCopies}</td>
                <td>{book.availableCopies}</td>

                <td>
                  <button onClick={() => handleEdit(book)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(book._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No books found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Books;
