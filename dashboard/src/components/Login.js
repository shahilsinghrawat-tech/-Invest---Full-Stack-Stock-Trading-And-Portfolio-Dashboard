import React, { useState } from "react";
import api from "../api";

const Login = ({ onAuthSuccess }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = isSignup ? "/signup" : "/login";
      const payload = isSignup
        ? { username, email, password }
        : { email, password };

      const res = await api.post(endpoint, payload);
      if (res.data?.user) {
        onAuthSuccess(res.data.user);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 380, margin: "80px auto", padding: 24, border: "1px solid #ddd", borderRadius: 6 }}>
      <h2>{isSignup ? "Create Account" : "Login to Dashboard"}</h2>
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        {isSignup && (
          <div style={{ marginBottom: 12 }}>
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{ width: "100%", padding: 8, marginTop: 4 }}
            />
          </div>
        )}

        <div style={{ marginBottom: 12 }}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
        </div>

        <button type="submit" disabled={loading} style={{ width: "100%", padding: 10 }}>
          {loading ? "Please wait..." : isSignup ? "Sign Up" : "Login"}
        </button>
      </form>

      <button
        type="button"
        onClick={() => {
          setIsSignup(!isSignup);
          setError("");
        }}
        style={{ marginTop: 12, background: "none", border: "none", color: "#4184f3", cursor: "pointer" }}
      >
        {isSignup ? "Already have an account? Login" : "New here? Create an account"}
      </button>
    </div>
  );
};

export default Login;