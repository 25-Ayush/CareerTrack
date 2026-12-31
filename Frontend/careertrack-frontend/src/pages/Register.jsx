import { useEffect , useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

function Dashboard(){
    const [stats , setStats] = useState({
        totalApplications:0,
        applied:0,
        interviewScheduled:0,
        selected:0,
        rejected:0,
    });

    const [loading , setLoading] = useState(true);
    const [error , setError] = useState("");

    useEffect(()=>{
        const fetchDashboard = async () => {
            try{
            const response = await api.get("/dashboard");
            setStats(response.data);
            }catch(err){
                setError(err.response?.data?.message || "Failed to load dashboard data.");
            }finally{
                setLoading(false);
            }
        };

        fetchDashboard();
    },[]);
     return (
    <div className="container">
      <div className="page-header">
        <h1>Dashboard</h1>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <p className="empty-state">Loading dashboard...</p>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card stat-total">
              <div className="stat-label">Total Applications</div>
              <div className="stat-value">{stats.totalApplications}</div>
            </div>

            <div className="stat-card stat-applied">
              <div className="stat-label">Applied</div>
              <div className="stat-value">{stats.applied}</div>
            </div>

            <div className="stat-card stat-interview">
              <div className="stat-label">Interview Scheduled</div>
              <div className="stat-value">{stats.interviewScheduled}</div>
            </div>

            <div className="stat-card stat-selected">
              <div className="stat-label">Selected</div>
              <div className="stat-value">{stats.selected}</div>
            </div>

            <div className="stat-card stat-rejected">
              <div className="stat-label">Rejected</div>
              <div className="stat-value">{stats.rejected}</div>
            </div>
          </div>

          <div className="card">
            <h2>Quick Actions</h2>
            <div className="actions">
              <Link to="/companies" className="btn btn-primary" style={{ textDecoration: "none" }}>
                Manage Companies
              </Link>
              <Link to="/jobs" className="btn btn-primary" style={{ textDecoration: "none" }}>
                Manage Jobs
              </Link>
              <Link to="/applications" className="btn btn-secondary" style={{ textDecoration: "none" }}>
                View Applications
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;