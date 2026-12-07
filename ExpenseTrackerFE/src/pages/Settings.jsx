
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  updateProfile,
  changePassword
} from "../api/authApi";
import "./Settings.css";

function Settings() {
  const navigate = useNavigate();

  const savedUser = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const [fullName, setFullName] = useState(
    savedUser?.fullName || ""
  );

  const [email] = useState(savedUser?.email || "");
  const [loading, setLoading] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);

  const handleSave = async () => {
    if (!fullName.trim()) {
      alert("Please enter your name");
      return;
    }

    try {
      setLoading(true);

      const response = await updateProfile({
        fullName: fullName.trim()
      });

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      alert("Profile updated successfully!");
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to update profile"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      alert("Please fill in all password fields");
      return;
    }

    if (newPassword.length < 8) {
      alert("New password must contain at least 8 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match");
      return;
    }

    if (currentPassword === newPassword) {
      alert("Choose a different new password");
      return;
    }

    try {
      setPasswordLoading(true);

      const response = await changePassword({
        currentPassword,
        newPassword
      });

      alert(response.data.message);

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to change password"
      );
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <div className="settings-page">

      <div className="settings-heading">
        <h1>Account Settings ⚙️</h1>
        <p>Manage your SpendWise account.</p>
      </div>

      <div className="settings-card">
        <h2>👤 Profile Information</h2>

        <div className="settings-avatar">
          {fullName.charAt(0).toUpperCase() || "U"}
        </div>

        <div className="settings-field">
          <label>Full Name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>

        <div className="settings-field">
          <label>Email Address</label>
          <input
            type="email"
            value={email}
            disabled
          />
          <small>Email address cannot be changed here.</small>
        </div>

        <button
          className="settings-save-btn"
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div className="settings-card">
        <h2>🔐 Change Password</h2>

        <div className="settings-field">
          <label>Current Password</label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
          />
        </div>

        <div className="settings-field">
          <label>New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password"
          />
        </div>

        <div className="settings-field">
          <label>Confirm New Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
          />
        </div>

        <button
          className="settings-save-btn"
          onClick={handleChangePassword}
          disabled={passwordLoading}
        >
          {passwordLoading ? "Updating..." : "Update Password"}
        </button>
      </div>

      <div className="settings-card logout-card">
        <h2>🚪 Logout</h2>
        <p>Logout from your SpendWise account.</p>

        <button
          className="settings-logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

    </div>
  );
}

export default Settings;
