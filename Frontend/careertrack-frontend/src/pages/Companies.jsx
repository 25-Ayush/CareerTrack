import { useEffect, useState } from "react";
import api from "../api/axios";

const initialForm = {
  companyName: "",
  website: "",
  location: "",
  description: "",
};

function Companies() {
  const [companies, setCompanies] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchCompanies = async () => {
    try {
      const response = await api.get("/companies");
      setCompanies(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load companies.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      if (editingId) {
        await api.put(`/companies/${editingId}`, form);
        setSuccess("Company updated successfully!");
      } else {
        await api.post("/companies", form);
        setSuccess("Company added successfully!");
      }
      setForm(initialForm);
      setEditingId(null);
      fetchCompanies();
    } catch (err) {
      const data = err.response?.data;
      const msg =
        data?.message ||
        (data && typeof data === "object" ? Object.values(data)[0] : null) ||
        "Operation failed.";
      setError(msg);
    }
  };

  const handleEdit = (company) => {
    setEditingId(company.id);
    setForm({
      companyName: company.companyName || "",
      website: company.website || "",
      location: company.location || "",
      description: company.description || "",
    });
    setError("");
    setSuccess("");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(initialForm);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this company?")) {
      return;
    }
    setError("");
    setSuccess("");

    try {
      await api.delete(`/companies/${id}`);
      setSuccess("Company deleted successfully!");
      fetchCompanies();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not delete company. Make sure it has no linked jobs."
      );
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Companies</h1>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {/* Add / Edit Company Form */}
      <div className="card">
        <h2>{editingId ? "Edit Company" : "Add New Company"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="companyName">Company Name *</label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                value={form.companyName}
                onChange={handleChange}
                placeholder="e.g., TCS, Infosys"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                name="location"
                type="text"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g., Pune, Bengaluru"
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                value={form.website}
                onChange={handleChange}
                placeholder="https://www.example.com"
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                rows={2}
                value={form.description}
                onChange={handleChange}
                placeholder="Short notes about the company"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId ? "Update Company" : "Add Company"}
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
      </div>

      {/* Companies Table */}
      <div className="card">
        <h2>Saved Companies ({companies.length})</h2>
        {loading ? (
          <p className="empty-state">Loading companies...</p>
        ) : companies.length === 0 ? (
          <p className="empty-state">No companies added yet. Add your first company above!</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Location</th>
                  <th>Website</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {companies.map((company) => (
                  <tr key={company.id}>
                    <td>{company.companyName}</td>
                    <td>{company.location || "-"}</td>
                    <td>
                      {company.website ? (
                        <a href={company.website} target="_blank" rel="noreferrer">
                          Visit
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td>{company.description || "-"}</td>
                    <td>
                      <div className="actions">
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => handleEdit(company)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(company.id)}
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

export default Companies;