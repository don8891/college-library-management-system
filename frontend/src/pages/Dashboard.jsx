import {useState,useEffect} from "react";
import API from "../services/api";

function Dashboard(){
const[dashboard ,setDashboard]= useState(null);
const[loading,setLoading] = useState(true);
const[error,setError] = useState("");

useEffect(()=>{
    fetchDashboard();
},[]);

const fetchDashboard = async() =>{
    try{
        const response = await API.get("/dashboard");
        setDashboard(response.data.dashboard);
    }
    catch(error){
        setError("Failed to load dashboard data");
        console.log(error);

    }
    finally{
        setLoading(false);

    }
};
if(loading){
    return <h2> Loading dashboard ....</h2>
}
if(error){
    return <h2>{error}</h2>
}

return (
    <div>
        <h1>Library Dashboard</h1>
        <div>
            <h3>Total Books</h3>
            <p>{dashboard.totalBooks}</p>
        </div>
        <div>
            <h3>Total Students</h3>
            <p>{dashboard.totalStudents}</p>
        </div>
        <div>
            <h3>Total Copies</h3>
            <p>{dashboard.totalCopies}</p>
        </div>

        <div>
            <h3>Available Copies</h3>
            <p>{dashboard.availableCopies}</p>
        </div>

        <div>
            <h3>Currently Issued</h3>
            <p>{dashboard.issuedBooks}</p>
        </div>

        <div>
            <h3>Returned Books</h3>
            <p>{dashboard.returnedBooks}</p>
        </div>
    </div>
);
}

export default Dashboard;