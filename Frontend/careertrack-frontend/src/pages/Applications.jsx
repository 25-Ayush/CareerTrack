import { useEffect, useState } from "react";
import api from "../api/axios";

const STATUS_OPTIONS = [
  "APPLIED",
  "INTERVIEW_SCHEDULED",
  "SELECTED",
  "REJECTED",
];

const formatStatus = (status) => status.replaceAll("_", " ");

const initialForm = {
  jobId: "",
  appliedDate: "",
  notes: "",
};

function Applications() {
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchData = async () => {
    try {
      const [appsRes, jobsRes] = await Promise.all([
        api.get("/applications"),
        api.get("/jobs"),
      ]);
      setApplications(appsRes.data);
      setJobs(jobsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load applications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleApply = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const payload = {
      jobId: Number(form.jobId),
      appliedDate: form.appliedDate || null,
      notes: form.notes,
    };

    try {
      await api.post("/applications", payload);
      setSuccess("Application submitted successfully!");
      setForm(initialForm);
      fetchData();
    } catch (err) {
      const data = err.response?.data;
      const msg =
        data?.message ||
        (data && typeof data === "object" ? Object.values(data)[0] : null) ||
        "Failed to submit application.";
      setError(msg);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    setError("");
    setSuccess("");

    try {
      await api.put(`/applications/${id}/status`, { status: newStatus });
      setSuccess("Application status updated!");
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update status.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to withdraw this application?")) {
      return;
    }
    setError("");
    setSuccess("");

    try {
      await api.delete(`/applications/${id}`);
      setSuccess("Application withdrawn successfully!");
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to withdraw application.");
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Job Applications</h1>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {/* Apply for a Job Form */}
      <div className="card">
        <h2>Apply for a Job</h2>
        {jobs.length === 0 ? (
          <p className="empty-state">
            Please add a job on the Jobs page before applying.
          </p>
        ) : (
          <form onSubmit={handleApply}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="jobId">Select Job *</label>
                <select
                  id="jobId"
                  name="jobId"
                  value={form.jobId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a job</option>
                  {jobs.map((job) => (
                    <option key={job.id} value={job.id}>
                      {job.title} — {job.companyName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="appliedDate">Applied Date (optional)</label>
                <input
                  id="appliedDate"
                  name="appliedDate"
                  type="date"
                  value={form.appliedDate}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="notes">Notes (optional)</label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={2}
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="e.g., Applied via LinkedIn, referral from Amit"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Submit Application
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Applications Table */}
      <div className="card">
        <h2>My Applications ({applications.length})</h2>
        {loading ? (
          <p className="empty-state">Loading applications...</p>
        ) : applications.length === 0 ? (
          <p className="empty-state">No applications yet. Apply for a job above!</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                  <th>Update Status</th>
                  <th>Notes</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id}>
                    <td>{app.jobTitle}</td>
                    <td>{app.companyName}</td>
                    <td>{app.appliedDate}</td>
                    <td>
                      <span className={`badge badge-${app.status.toLowerCase()}`}>
                        {formatStatus(app.status)}
                      </span>
                    </td>
                    <td>
                      <select
                        className="status-select"
                        value={app.status}
                        onChange={(e) => handleStatusChange(app.id, e.target.value)}
                      >
                        {STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {formatStatus(status)}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>{app.notes || "-"}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(app.id)}
                      >
                        Withdraw
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Applications;