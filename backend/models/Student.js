const mongoose = require("mongoose");
const studentSchema = new mongoose.Schema({
    name :{
        type : String,
        required : true,
        trim : true 

    },
    registerNumber:{
        type : String,
        required : true,
        unique: true,
        trim : true
    },
    department :{
        type : String,
        required :true,
        trim : true
    },
    email :{
        type : String,
        required : true,
        unique: true,
        trim : true,
        lowercase : true
    },
    phone :{
        type :String,
        required : true,
        trim : true
        
    }

},{
    timestamps: true

});
const Student = mongoose.model("Student",studentSchema);
module.exports = Student;