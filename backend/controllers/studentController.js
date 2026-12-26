const Student = require("../models/Student");

const mongoose = require("mongoose");

//ADD A STUDENT
const addStudent = async(req,res)=>{
    try{
        const {name, registerNumber,department,email,phone} = req.body;
    
    //to validate every field is filled
    
        if(!name || !registerNumber || !department || !email ||!phone){
        return res.status(400).json({
            success : false,
            message : "All fields are required"
        });
    };
    
    //check if student exists
    
    const existingStudent = await Student.findOne({registerNumber});
    if(existingStudent){
        return res.status(409).json({
            success : false,
            message : "Student already exists"
        });

    };
    const newStudent = await Student.create({
        name,
        registerNumber,
        department,
        email,
        phone
    });
    res.status(201).json({
        success:true,
        message : "Student added successfully",
        student : newStudent
    });

    }
    catch(error){
        res.status(500).json({
            success : false,
            error : error.message
        });
    }
};

//GET ALL STUDENTS

const getStudents = async(req,res)=>{
    try{
        
        const students = await Student.find();
        res.status(200).json({
            success : true,
            count : students.length,
            students : students
        });

    }
    catch(error){
        res.status(500).json({
            success : false,
            error: error.message
        });

    }
};

//READ A STUDENT BY ID 
const getStudentById = async(req,res)=>{
    try{
        const id = req.params.id;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success :false,
                message : "Invalid studentId"
            });
        };
        const student = await Student.findById(id);
        if(!student){
            return res.status(404).json({
                success : false,
                message : "Student not found"
            });
        };

        res.status(200).json({
            success : true,
            student : student
        });


    }
    catch(error){
        res.status(500).json({
            success :false,
            error: error.message
        });
    }
};

//UPDATE A STUDENT

const updateStudent = async(req,res)=>{
    try{
        const id = req.params.id;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success :false,
                message : "Invalid studentId"
            });
        };
        const student = await Student.findByIdAndUpdate(id,req.body,
            {
                new:true,
                runValidators: true
            });
        if(!student){
            return res.status(404).json({
                success : false,
                message : "Student not found"
            });
        };
        res.status(200).json({
            success :true,
            message : "Student updated successfully",
            student : student
        });

    }
    catch(error){
        res.status(500).json({
            success : false,
            error : error.message
        });
    }
};

//DELETE A STUDENT

const deleteStudent = async(req,res)=>{
    try{
        const id = req.params.id;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success :false,
                message : "Invalid studentId"
            });
        };
        const student = await Student.findByIdAndDelete(id);
        if(!student){
            return res.status(404).json({
                success : false,
                message : "Student not found"
            });
        };
        res.status(200).json({
            success: true,
            message : "Student deleted successfully"
        });

    }
    catch(error){
        res.status(500).json({
            success : false,
            error: error.message
        });
    }
};

module.exports ={
    addStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};