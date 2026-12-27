
import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      const response = await API.get("/dashboard");
      setDashboard(response.data.dashboard);
    } catch (error) {
      console.log(error);
      alert("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return <h2>Loading Dashboard...</h2>;
  }

  if (!dashboard) {
    return <h2>Unable to load dashboard data.</h2>;
  }

  return (
    <div>
      <h1>Library Dashboard</h1>

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h3>Total Books</h3>
          <h2>{dashboard.totalBooks}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Total Students</h3>
          <h2>{dashboard.totalStudents}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Total Copies</h3>
          <h2>{dashboard.totalCopies}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Available Copies</h3>
          <h2>{dashboard.availableCopies}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Currently Issued</h3>
          <h2>{dashboard.issuedBooks}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Returned Books</h3>
          <h2>{dashboard.returnedBooks}</h2>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
