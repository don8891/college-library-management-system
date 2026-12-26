const Book = require("../models/Book");
const Issue = require("../models/Issue");
const mongoose = require("mongoose");


//adding a book
const addBook= async(req,res)=>{
    try{
        const {title,author,isbn,category,totalCopies}=req.body;
//make sure that every field is compulsory

        if(!title || !author || !isbn || !category || totalCopies ===undefined){
            return res.status(400).json({
                success:false,
                message:"All fields are required"
            });
        }
//totalCopies should be an integer

        if(!Number.isInteger(totalCopies) || totalCopies<1){
            return res.status(400).json({
                success:false,
                message : " Number of books should be integer"
            });
        }
//no other same isbn -> no same book exists

        const existingBook = await Book.findOne({isbn})
        if (existingBook){
            return res.status(409).json({
                success :false,
                message : "A book with this ISBN already exists"
            });
        }

        const newBook = await Book.create({
            title,
            author,
            isbn,
            category,
            totalCopies,
            availableCopies : totalCopies

        });
        res.status(201).json({
            success:true,
            message : "Book added successfully",
            book:newBook
        });


    }
    catch(error){
        console.log("Book failed to add");
        res.status(500).json({
            success : false,
            error : error.message

        });

    }
};

//GET ALL BOOKS

const getBooks = async(req,res)=>{
    try{
        const books = await Book.find();
        res.status(200).json({
            success : true,
            count : books.length,
            books: books
        });
    }
    catch(error){
        res.status(500).json({
            success :false,
            error : error.message
        });
    }
};

//GET BOOKS BY ID

const getBookById = async(req,res)=>{
    try{
        const id = req.params.id;
//checking if bookid is same as mongoDB id

        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success : false,
                message : "Invalid book id"
            });
        };

        const book = await Book.findById(id);
        if(!book){
            return res.status(404).json({
                success : false,
                message : "Book not found"
            });
        };
        res.status(200).json({
            success: true,
            book : book
        });

    }
    catch(error){
        res.status(500).json({
            success : false,
            message : "Failed to fetch",
            error : error.message
        });
    }
};

//UPDATE BOOK 
const updateBook = async(req,res)=>{
    try{
        const id = req.params.id;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success : false,
                message : "Invalid book id"
            });
        };
        
        const book = await Book.findByIdAndUpdate(req.params.id , req.body,
            {
                new:true,
                runValidators : true
            });
        if(!book){
            return res.status(404).json({
                success:false,
                message : "Book not found"
            });
        };
        res.status(200).json({
            success : true,
            message : "Book updated successfully",
            book : book
        });
    }
    catch(error){
        res.status(500).json({
            success : false,
            message :"Book did not updated",
            error : error.message
        });
    }
};

// DELETE A BOOK

const deleteBook = async(req,res)=>{
    try{
        const id = req.params.id;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success : false,
                message : "Invalid book id"
            });
        };
        
        const book = await Book.findById(req.params.id);
        if(!book){
            return res.status(404).json({
                message : "Book not found"

            });
        };
        const activeIssue = await Issue.findOne({
            book : req.params.id,
            status:"Issued"
        });
        if(activeIssue){
            return res.status(400).json({
                success : false,
                message : "Cannot delete a book that is currently issued"
            });
        };
        await Book.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message : "Book deleted successfully"
        });

    }
    catch(error){
        res.status(500).json({
            message : "Book not removed",
            error : error.message
        });

    }
};
module.exports = {
    addBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook
};
