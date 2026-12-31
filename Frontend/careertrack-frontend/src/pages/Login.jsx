import { useState } from "react";
import { Link , useNavigate } from "react-router-dom";
import api from "../api/axios";
import { saveAuth } from "../utils/auth";

function Login(){
    const navigate = useNavigate();

    const [email , setEmail] = useState("");
    const [password , setPassword] = useState("");
    const [ error , setError] = useState("");
    const [loading , setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        
        try{
            const response = await api.post("/auth/login", {email , password});
            saveAuth(response.data);
            navigate("/dashboard");
        }catch(err){
            const data = err.response?.data;
            const meg = data?.message || (data && typeof data === "object" ? Object.values(data)[0]:null) ||
            "Login failed. Please check your credentials.";
            setError(msg);
        }finally{
            setLoading(false);
        }
    };

    return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1>CareerTrack</h1>
        <p className="auth-subtitle">Sign in to manage your job applications</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="auth-footer">
          Don&apos;t have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;