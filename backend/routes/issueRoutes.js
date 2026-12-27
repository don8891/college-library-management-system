const express = require("express");
const router = express.Router();

// Import controller functions
const {
    issueBook,
    returnBook,
    getAllIssues,
    getIssueById
} = require("../controllers/issueController");

// ISSUE A BOOK
router.post("/", issueBook);

// RETURN A BOOK
router.put("/return/:issueId", returnBook);

// GET ALL ISSUE RECORDS
router.get("/", getAllIssues);

// GET ISSUE BY ID
router.get("/:id", getIssueById);

module.exports = router;