const Issue = require("../models/Issue");
const Student = require("../models/Student");
const Book = require("../models/Book");
const mongoose = require("mongoose");

//ISSUE A BOOK
const issueBook = async (req, res) => {
    try {
        const { bookId, studentId, dueDate } = req.body;

        // Check required fields
        if (!bookId || !studentId || !dueDate) {
            return res.status(400).json({
                success: false,
                message: "Book ID, Student ID and Due Date are required"
            });
        }

        // Check valid IDs
        if (
            !mongoose.Types.ObjectId.isValid(bookId) ||
            !mongoose.Types.ObjectId.isValid(studentId)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid Book ID or Student ID"
            });
        }

        // Check whether book exists
        const book = await Book.findById(bookId);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        // Check whether student exists
        const student = await Student.findById(studentId);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        // Check book availability
        if (book.availableCopies < 1) {
            return res.status(400).json({
                success: false,
                message: "Book is not available"
            });
        }

        // Check whether student already has this book
        const existingIssue = await Issue.findOne({
            book: bookId,
            student: studentId,
            status: "Issued"
        });

        if (existingIssue) {
            return res.status(400).json({
                success: false,
                message: "Student has already borrowed this book"
            });
        }

        // Validate due date
        const parsedDueDate = new Date(dueDate);

        if (isNaN(parsedDueDate.getTime()) || parsedDueDate <= new Date()) {
            return res.status(400).json({
                success: false,
                message: "Due date must be a valid future date"
            });
        }

        // Create issue record
        const newIssue = await Issue.create({
            book: bookId,
            student: studentId,
            dueDate: parsedDueDate
        });

        // Decrease available copies
        book.availableCopies -= 1;
        await book.save();

        res.status(201).json({
            success: true,
            message: "Book issued successfully",
            issue: newIssue
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};


// RETURN A BOOK

const returnBook = async (req, res) => {
    try {
        const { issueId } = req.params;

        // Validate issue ID
        if (!mongoose.Types.ObjectId.isValid(issueId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid issue ID"
            });
        }

        // Find issue record
        const issue = await Issue.findById(issueId);

        if (!issue) {
            return res.status(404).json({
                success: false,
                message: "Issue record not found"
            });
        }

        // Check whether already returned
        if (issue.status === "Returned") {
            return res.status(400).json({
                success: false,
                message: "Book has already been returned"
            });
        }

        // Update issue record
        issue.status = "Returned";
        issue.returnDate = new Date();

        await issue.save();

        // Increase available copies
        const book = await Book.findById(issue.book);

        if (book) {
            book.availableCopies += 1;
            await book.save();
        }

        res.status(200).json({
            success: true,
            message: "Book returned successfully",
            issue: issue
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};


// GET ALL ISSUE RECORDS

const getAllIssues = async (req, res) => {
    try {
        const issues = await Issue.find()
            .populate("book")
            .populate("student");

        res.status(200).json({
            success: true,
            count: issues.length,
            issues: issues
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};


// 4. GET ISSUE BY ID

const getIssueById = async (req, res) => {
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid issue ID"
            });
        }

        const issue = await Issue.findById(id)
            .populate("book")
            .populate("student");

        if (!issue) {
            return res.status(404).json({
                success: false,
                message: "Issue record not found"
            });
        }

        res.status(200).json({
            success: true,
            issue: issue
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

module.exports = {
    issueBook,
    returnBook,
    getAllIssues,
    getIssueById
};


