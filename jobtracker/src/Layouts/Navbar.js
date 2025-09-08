// src/components/layout/Navbar.jsx
import React from "react";
import { useAuth } from "../../context/AuthContext";
import LogoutButton from "../LogoutButton";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { currentUser } = useAuth();

  return (
    <nav style={styles.nav}>
      <div>
        <Link to="/dashboard" style={styles.logo}>
          JobTracker
        </Link>
      </div>
      {currentUser && (
        <div style={styles.right}>
          <span style={styles.email}>Hello, {currentUser.email}</span>
          <LogoutButton />
        </div>
      )}
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#333",
    color: "white",
  },
  logo: {
    fontSize: "1.5rem",
    color: "white",
    textDecoration: "none",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  email: {
    fontSize: "14px",
  },
};

export default Navbar;