const express = require("express");
const router = express.Router();
const {
    addBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook
}= require("../controllers/bookController");

//add a book
router.post('/',addBook);
//read all books
router.get('/',getBooks);
//read a single book
router.get('/:id',getBookById);
//update a book
router.put('/:id',updateBook);
//delete a book
router.delete('/:id',deleteBook);

module.exports = router;