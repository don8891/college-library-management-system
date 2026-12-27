const Student = require("../models/Student");
const Book = require("../models/Book");
const Issue = require("../models/Issue");

const getDashboard = async(req,res)=>{
    try{
        const totalBooks = await Book.countDocuments();
        const totalStudents = await Student.countDocuments();

        const books = await Book.find();
        let totalCopies = 0;
        let availableCopies = 0;
        
        books.forEach((book)=>{
            totalCopies+=book.totalCopies;
            availableCopies+=book.availableCopies;
        });

        const issuedBooks = await Issue.countDocuments({
            status: "Issued"
        });
        const returnedBooks = await Issue.countDocuments({
            status :"Returned"
        });
        res.status(200).json({
            success : true,
            dashboard :{
                totalBooks,
                totalStudents,
                totalCopies,
                availableCopies,
                issuedBooks,
                returnedBooks
            }
        });
    }
    catch(error){
        res.status(500).json({
            success :false,
            message : "failed to get data from dashboard",
            error : error.message
        });
    }

};
module.exports = {
    getDashboard
};