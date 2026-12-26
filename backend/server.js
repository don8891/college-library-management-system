const express= require("express");
const app = express();
app.use(express.json());

app.get('/',(req,res)=>{
    res.send("Library Managemnet System API is running");
});

app.get('/api',(req,res)=>{
    res.status(200).json({
        success:true,
        message : "LMS backend is ready"
    });
})

app.listen(process.env.PORT||5000,()=>{
    console.log("Server running on port 5000");
});

