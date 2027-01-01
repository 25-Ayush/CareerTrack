import { NavLink , useNavigate } from "react-router-dom";
import { clearAuth, getUser } from "../utils/auth";

function Navbar(){
    const navigate = useNavigate();
    const user = getUser();

    const handleLogout = () => {
        clearAuth();
        navigate("/login");
    };

     return (
    <nav className="navbar">
      <div className="nav-brand">CareerTrack</div>

      <div className="nav-links">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/companies">Companies</NavLink>
        <NavLink to="/jobs">Jobs</NavLink>
        <NavLink to="/applications">Applications</NavLink>
        <NavLink to="/profile">Profile</NavLink>
      </div>

      <div className="nav-right">
        <span className="nav-user">Hi, {user?.fullName || "User"}</span>
        <button className="btn btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
