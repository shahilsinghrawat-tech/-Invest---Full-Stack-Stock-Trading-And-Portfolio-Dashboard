import React , { useState, useEffect } from "react";
import api from "../api";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import Login  from "./Login";

const FRONTEND_SIGNUP_URL =
  process.env.REACT_APP_FRONTEND_URL || "http://localhost:3001/signup";
 
const Home = () => {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .get("/verify")
      .then((res) => {
        if (active && res.data?.status && res.data?.user) {
          setUser(res.data.user);
        } else if (active) {
          setUser(null);
        }
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setCheckingAuth(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!checkingAuth && !user) {
      window.location.replace(FRONTEND_SIGNUP_URL);
    }
  }, [checkingAuth, user]);

  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      setUser(null);
      window.location.replace(FRONTEND_SIGNUP_URL);
    }
  };

  if (checkingAuth || !user) {
    return <div style={{ padding: 24 }}>Checking session...</div>;
  }

  return (
    <>
      <TopBar user={user} onLogout={handleLogout} />
      <Dashboard user={user} />
    </>
  );
};

export default Home;