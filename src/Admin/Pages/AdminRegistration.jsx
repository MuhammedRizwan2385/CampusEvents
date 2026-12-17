
import React, { useState } from "react";
import { FaGraduationCap, FaUser, FaBuilding } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { Link } from "react-router-dom";

function AdminRegistration() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    console.log({
      name: formData.name,
      email: formData.email,
      department: formData.department,
      password: formData.password,
    });

    alert("Registration form submitted successfully!");

    setFormData({
      name: "",
      email: "",
      department: "",
      password: "",
      confirmPassword: "",
    });
  };

  const inputStyle = {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #D1D5DB",
    fontSize: "0.9rem",
  };

  const labelStyle = {
    fontSize: "0.85rem",
    fontWeight: "600",
    color: "#374151",
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center min-vh-100"
      style={{
        backgroundColor: "#F3F4F6",
        padding: "20px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        className="row g-0 overflow-hidden shadow-sm"
        style={{
          maxWidth: "950px",
          width: "100%",
          borderRadius: "20px",
          backgroundColor: "#FFFFFF",
          border: "1px solid #E5E7EB",
        }}
      >
        {/* Left Branding Panel */}
        <div
          className="col-md-4 d-flex flex-column justify-content-center text-white"
          style={{
            background:
              "linear-gradient(180deg, #0D1538 0%, #111C48 100%)",
            padding: "40px 30px",
            minHeight: "580px",
          }}
        >
          <div className="text-center">
            <FaGraduationCap
              size={48}
              style={{
                color: "#F59E0B",
                marginBottom: "8px",
              }}
            />

            <h4
              style={{
                color: "#FBBF24",
                fontWeight: "700",
                marginBottom: "2px",
              }}
            >
              <span style={{ color: "#FFFFFF" }}>Campus</span>
              Events
            </h4>

            <p
              style={{
                fontSize: "0.85rem",
                color: "#E5E7EB",
                margin: 0,
              }}
            >
              Admin Portal
            </p>
          </div>

          <div className="my-5">
            <h5
              style={{
                fontWeight: "600",
                lineHeight: "1.5",
                marginBottom: "16px",
              }}
            >
              Create Your Admin Account
            </h5>

            <div
              style={{
                width: "40px",
                height: "3px",
                backgroundColor: "#F59E0B",
                borderRadius: "2px",
                marginBottom: "20px",
              }}
            />

            <p
              style={{
                color: "#D1D5DB",
                fontSize: "0.9rem",
                lineHeight: "1.7",
              }}
            >
              Join CampusEvents and manage college events,
              student registrations and department activities
              from one place.
            </p>
          </div>

          <div className="mt-auto text-center">
            <small style={{ color: "#9CA3AF" }}>
              CampusEvents Admin Portal
            </small>
          </div>
        </div>

        {/* Right Registration Form */}
        <div
          className="col-md-8 d-flex flex-column justify-content-center"
          style={{
            padding: "40px 60px",
          }}
        >
          {/* Heading */}
          <div className="text-center mb-4">
            <h3
              style={{
                fontWeight: "700",
                color: "#111827",
                marginBottom: "6px",
              }}
            >
              Admin Registration
            </h3>

            <p
              style={{
                fontSize: "0.9rem",
                color: "#6B7280",
                margin: 0,
              }}
            >
              Create your department admin account
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Admin Name */}
            <div className="mb-3">
              <label
                className="form-label d-flex align-items-center"
                style={labelStyle}
              >
                <FaUser className="me-2" />
                Admin Name
              </label>

              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                style={inputStyle}
                required
              />
            </div>

            {/* Email */}
            <div className="mb-3">
              <label
                className="form-label d-flex align-items-center"
                style={labelStyle}
              >
                <MdOutlineEmail size={17} className="me-2" />
                Email Address
              </label>

              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                style={inputStyle}
                required
              />
            </div>

            {/* Department */}
            <div className="mb-3">
              <label
                className="form-label d-flex align-items-center"
                style={labelStyle}
              >
                <FaBuilding className="me-2" />
                Department
              </label>

              <select
                name="department"
                className="form-select"
                value={formData.department}
                onChange={handleChange}
                style={inputStyle}
                required
              >
                <option value="">Select your department</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Commerce">Commerce</option>
                <option value="Electronics">Electronics</option>
                <option value="English">English</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Physics">Physics</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Password */}
            <div className="mb-3">
              <label
                className="form-label d-flex align-items-center"
                style={labelStyle}
              >
                <FiLock className="me-2" />
                Password
              </label>

              <div className="position-relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="form-control"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  style={{
                    ...inputStyle,
                    paddingRight: "42px",
                  }}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="position-absolute border-0 bg-transparent"
                  style={{
                    right: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#6B7280",
                  }}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="mb-3">
              <label
                className="form-label d-flex align-items-center"
                style={labelStyle}
              >
                <FiLock className="me-2" />
                Confirm Password
              </label>

              <div className="position-relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  className="form-control"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  style={{
                    ...inputStyle,
                    paddingRight: "42px",
                  }}
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="position-absolute border-0 bg-transparent"
                  style={{
                    right: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#6B7280",
                  }}
                >
                  {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="alert alert-danger py-2 small">
                {error}
              </div>
            )}

            {/* Register Button */}
            <button
              type="submit"
              className="btn w-100 text-white mt-2"
              style={{
                background:
                  "linear-gradient(90deg, #7C3AED 0%, #5B21B6 100%)",
                padding: "11px",
                borderRadius: "8px",
                fontWeight: "600",
                fontSize: "0.95rem",
                border: "none",
              }}
            >
              Create Admin Account
            </button>
          </form>

          {/* Login Link */}
          <div className="text-center mt-4">
            <span
              style={{
                fontSize: "0.85rem",
                color: "#6B7280",
              }}
            >
              Already have an admin account?{" "}
            </span>

            <Link
              to="/admin/login"
              style={{
                color: "#6D28D9",
                fontWeight: "600",
                textDecoration: "none",
                fontSize: "0.85rem",
              }}
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminRegistration;
