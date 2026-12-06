import React, { useState } from "react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";
const DASHBOARD_URL = process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3000";

function Signup() {
  const [isLogin, setIsLogin] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = isLogin ? "/login" : "/signup";
      const payload = isLogin
        ? { email: formData.email, password: formData.password }
        : formData;

      const res = await axios.post(`${BACKEND_URL}${endpoint}`, payload, {
        withCredentials: true, // Yeh sabse zaroori hai taaki JWT cookie save ho!
      });

      if (res.data?.success || res.data?.user) {
        window.location.href = DASHBOARD_URL;
      } else {
        setError(res.data?.message || "Authentication failed");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Backend se connect nahi ho pa raha hai."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5 mb-5" style={{ maxWidth: "450px" }}>
      <h2 className="mb-3">{isLogin ? "Login to Kite" : "Open a Trading Account"}</h2>
      <p className="text-muted mb-4">
        {isLogin
          ? "Enter your credentials to access your dashboard."
          : "Sign up to start investing in stocks & mutual funds."}
      </p>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              name="username"
              className="form-control"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>
        )}

        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input
            type="email"
            name="email"
            className="form-control"
            placeholder="name@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            name="password"
            className="form-control"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={loading}
        >
          {loading ? "Please wait..." : isLogin ? "Login" : "Sign Up"}
        </button>
      </form>

      <div className="mt-3 text-center">
        <button
          type="button"
          className="btn btn-link text-decoration-none"
          onClick={() => {
            setIsLogin(!isLogin);
            setError("");
          }}
        >
          {isLogin
            ? "New user? Create an account"
            : "Already have an account? Login"}
        </button>
      </div>
    </div>
  );
}

export default Signup;