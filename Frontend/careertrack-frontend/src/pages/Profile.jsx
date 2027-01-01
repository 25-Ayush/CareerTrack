import { useEffect, useState } from "react";
import api from "../api/axios";
import { getToken, saveAuth } from "../utils/auth";

function Profile() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
  });
  const [meta, setMeta] = useState({
    id: null,
    email: "",
    createdAt: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/users/profile");
        const data = response.data;
        setForm({
          fullName: data.fullName || "",
          phone: data.phone || "",
        });
        setMeta({
          id: data.id,
          email: data.email || "",
          createdAt: data.createdAt || "",
        });
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const response = await api.put("/users/profile", form);
      const updated = response.data;

      setForm({
        fullName: updated.fullName || "",
        phone: updated.phone || "",
      });

      // Keep localStorage user info in sync with the updated name
      saveAuth({
        token: getToken(),
        userId: updated.id,
        fullName: updated.fullName,
        email: updated.email,
      });

      setSuccess("Profile updated successfully!");
    } catch (err) {
      const data = err.response?.data;
      const msg =
        data?.message ||
        (data && typeof data === "object" ? Object.values(data)[0] : null) ||
        "Failed to update profile.";
      setError(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>My Profile</h1>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card">
        <h2>Account Details</h2>
        {loading ? (
          <p className="empty-state">Loading profile...</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="fullName">Full Name *</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange}
                  maxLength={100}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="text"
                  value={form.phone}
                  onChange={handleChange}
                  maxLength={15}
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email (read-only)</label>
                <input
                  id="email"
                  type="email"
                  value={meta.email}
                  disabled
                />
              </div>

              <div className="form-group">
                <label htmlFor="createdAt">Member Since</label>
                <input
                  id="createdAt"
                  type="text"
                  value={
                    meta.createdAt
                      ? new Date(meta.createdAt).toLocaleDateString()
                      : "-"
                  }
                  disabled
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? "Saving..." : "Update Profile"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default Profile;