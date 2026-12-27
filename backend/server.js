const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express= require("express");
const dotenv =require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

const bookRoutes  = require("./routes/bookRoutes");
const studentRoutes= require("./routes/studentRoutes");
const issueRoutes = require("./routes/issueRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");


app.use("/api/books",bookRoutes);
app.use("/api/students",studentRoutes);
app.use("/api/issues",issueRoutes);
app.use("/api/dashboard",dashboardRoutes);


app.get('/',(req,res)=>{
    res.send("Library Managemnet System API is running");
});

app.get('/api',(req,res)=>{
    res.status(200).json({
        success:true,
        message : "LMS backend is ready"
    });
});

const startServer = async()=>{
    try{
    await connectDB();
    
    app.listen(process.env.PORT||5000,()=>{
    console.log("Server running on port 5000");

    });
    }
    catch(error){
        console.error("Failed to start server :",error.message);
        process.exit(1);
    }

};
startServer();
