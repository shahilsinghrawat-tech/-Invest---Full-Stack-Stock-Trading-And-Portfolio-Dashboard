import React , { useState, useEffect } from "react";
import api from "../api";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import Login  from "./Login";

 
const Home = () => {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    let active = true;
    api.get("/verify")  
      .then((res) => {
        if(active && res.data?.status) {
          setUser(res.data.user);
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

  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } finally {
      setUser(null);
    }
  };

  if (checkingAuth) {
    return <div style={{ padding: 24 }}>Checking session...</div>;
  }

  if(!user) {
    return <Login onAuthSuccess={(loggedInUser) => setUser(loggedInUser)} />;
  }

  return (
    <>
      <TopBar user={user} onLogout={handleLogout}/>
      <Dashboard user={user}/>
    </>
  );
};

export default Home;