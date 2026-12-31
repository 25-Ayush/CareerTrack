import { useEffect, useState } from "react";
import api from "../api/axios";

const initialForm = {
  title: "",
  jobType: "Full-Time",
  location: "",
  salaryPackage: "",
  jobUrl: "",
  description: "",
  companyId: "",
};

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [filterCompanyId, setFilterCompanyId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchData = async (companyId = "") => {
    try {
      const jobsUrl = companyId ? `/jobs/company/${companyId}` : "/jobs";
      const [jobsRes, companiesRes] = await Promise.all([
        api.get(jobsUrl),
        api.get("/companies"),
      ]);
      setJobs(jobsRes.data);
      setCompanies(companiesRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load jobs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleFilterChange = (e) => {
    const selectedId = e.target.value;
    setFilterCompanyId(selectedId);
    fetchData(selectedId);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const payload = {
      ...form,
      companyId: Number(form.companyId),
    };

    try {
      if (editingId) {
        await api.put(`/jobs/${editingId}`, payload);
        setSuccess("Job updated successfully!");
      } else {
        await api.post("/jobs", payload);
        setSuccess("Job added successfully!");
      }
      setForm(initialForm);
      setEditingId(null);
      fetchData(filterCompanyId);
    } catch (err) {
      const data = err.response?.data;
      const msg =
        data?.message ||
        (data && typeof data === "object" ? Object.values(data)[0] : null) ||
        "Operation failed.";
      setError(msg);
    }
  };

  const handleEdit = (job) => {
    setEditingId(job.id);
    setForm({
      title: job.title || "",
      jobType: job.jobType || "Full-Time",
      location: job.location || "",
      salaryPackage: job.salaryPackage || "",
      jobUrl: job.jobUrl || "",
      description: job.description || "",
      companyId: String(job.companyId),
    });
    setError("");
    setSuccess("");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(initialForm);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) {
      return;
    }
    setError("");
    setSuccess("");

    try {
      await api.delete(`/jobs/${id}`);
      setSuccess("Job deleted successfully!");
      fetchData(filterCompanyId);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not delete job. Check if you already have an application for it."
      );
    }
  };

  const handleApply = async (jobId) => {
    setError("");
    setSuccess("");

    try {
      await api.post("/applications", { jobId });
      setSuccess("Applied successfully! Check the Applications page to track it.");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to apply for this job.");
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Jobs</h1>

        <div className="filter-bar">
          <label htmlFor="filterCompany">Filter:</label>
          <select
            id="filterCompany"
            value={filterCompanyId}
            onChange={handleFilterChange}
          >
            <option value="">All Companies</option>
            {companies.map((company) => (
              <option key={company.id} value={company.id}>
                {company.companyName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {/* Add / Edit Job Form */}
      <div className="card">
        <h2>{editingId ? "Edit Job" : "Add New Job"}</h2>
        {companies.length === 0 ? (
          <p className="empty-state">
            Please add at least one company first before adding a job.
          </p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="title">Job Title *</label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g., Java Full Stack Developer"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="companyId">Company *</label>
                <select
                  id="companyId"
                  name="companyId"
                  value={form.companyId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a company</option>
                  {companies.map((company) => (
                    <option key={company.id} value={company.id}>
                      {company.companyName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="jobType">Job Type</label>
                <select
                  id="jobType"
                  name="jobType"
                  value={form.jobType}
                  onChange={handleChange}
                >
                  <option value="Full-Time">Full-Time</option>
                  <option value="Internship">Internship</option>
                  <option value="Part-Time">Part-Time</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="location">Location</label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g., Pune, Remote"
                />
              </div>

              <div className="form-group">
                <label htmlFor="salaryPackage">Salary Package</label>
                <input
                  id="salaryPackage"
                  name="salaryPackage"
                  type="text"
                  value={form.salaryPackage}
                  onChange={handleChange}
                  placeholder="e.g., 6 LPA"
                />
              </div>

              <div className="form-group">
                <label htmlFor="jobUrl">Job Posting URL</label>
                <input
                  id="jobUrl"
                  name="jobUrl"
                  type="text"
                  value={form.jobUrl}
                  onChange={handleChange}
                  placeholder="https://careers.example.com/job"
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="description">Description / Skills</label>
                <textarea
                  id="description"
                  name="description"
                  rows={2}
                  value={form.description}
                  onChange={handleChange}
                  placeholder="e.g., Java, Spring Boot, React, MySQL"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingId ? "Update Job" : "Add Job"}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCancelEdit}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        )}
      </div>

      {/* Jobs Table */}
      <div className="card">
        <h2>Saved Jobs ({jobs.length})</h2>
        {loading ? (
          <p className="empty-state">Loading jobs...</p>
        ) : jobs.length === 0 ? (
          <p className="empty-state">No jobs found. Add your first job above!</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Company</th>
                  <th>Type</th>
                  <th>Location</th>
                  <th>Package</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id}>
                    <td>
                      {job.jobUrl ? (
                        <a href={job.jobUrl} target="_blank" rel="noreferrer">
                          {job.title}
                        </a>
                      ) : (
                        job.title
                      )}
                    </td>
                    <td>{job.companyName}</td>
                    <td>{job.jobType || "-"}</td>
                    <td>{job.location || "-"}</td>
                    <td>{job.salaryPackage || "-"}</td>
                    <td>
                      <div className="actions">
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => handleApply(job.id)}
                        >
                          Apply
                        </button>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => handleEdit(job)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(job.id)}
                        >
                          Delete
                        </button>
                      </div>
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

export default Jobs;