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

    const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [changingPassword, setChangingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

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

    const handlePasswordChange = (e) => {
    setPasswordForm({ ...passwordForm, [e.target.name]: e.target.value });
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess("");

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError("New password and confirm password do not match.");
      return;
    }

    setChangingPassword(true);

    try {
      await api.put("/users/change-password", passwordForm);
      setPasswordSuccess("Password changed successfully!");
      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      const data = err.response?.data;
      const msg =
        data?.message ||
        (data && typeof data === "object" ? Object.values(data)[0] : null) ||
        "Failed to change password.";
      setPasswordError(msg);
    } finally {
      setChangingPassword(false);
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
            {/* Change Password Card */}
      <div className="card">
        <h2>Change Password</h2>

        {passwordError && <div className="alert alert-error">{passwordError}</div>}
        {passwordSuccess && (
          <div className="alert alert-success">{passwordSuccess}</div>
        )}

        <form onSubmit={handlePasswordSubmit}>
          <div className="form-grid">
            <div className="form-group full-width">
              <label htmlFor="currentPassword">Current Password *</label>
              <input
                id="currentPassword"
                name="currentPassword"
                type="password"
                value={passwordForm.currentPassword}
                onChange={handlePasswordChange}
                placeholder="Enter your current password"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="newPassword">New Password * (min 8 characters)</label>
              <input
                id="newPassword"
                name="newPassword"
                type="password"
                value={passwordForm.newPassword}
                onChange={handlePasswordChange}
                placeholder="Enter new password"
                minLength={8}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm New Password *</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={passwordForm.confirmPassword}
                onChange={handlePasswordChange}
                placeholder="Confirm new password"
                minLength={8}
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={changingPassword}
            >
              {changingPassword ? "Updating..." : "Change Password"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Profile;