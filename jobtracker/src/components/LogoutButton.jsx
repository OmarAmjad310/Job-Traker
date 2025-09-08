// src/components/LogoutButton.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../firebase/auth";

const LogoutButton = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutUser();
    navigate("/login", { replace: true });
  };

  return (
    <button onClick={handleLogout} style={styles.button}>
      Logout
    </button>
  );
};

const styles = {
  button: {
    backgroundColor: "#d32f2f",
    color: "white",
    border: "none",
    padding: "10px 16px",
    fontSize: "14px",
    borderRadius: "4px",
    cursor: "pointer",
    marginTop: "10px",
  },
};

export default LogoutButton;